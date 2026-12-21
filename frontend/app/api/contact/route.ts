import { NextRequest, NextResponse } from 'next/server'

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// Не больше 3 заявок с одного IP за 10 минут (в памяти процесса — для одного сервера этого достаточно)
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 3
const hits = new Map<string, number[]>()
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > RATE_MAX
}

/** Признаки шаблонных спам-заявок. Заявку не выбрасываем, а помечаем — решает человек. */
function spamReasons(contact: string, message: string, type: string) {
  const reasons: string[] = []
  const digits = contact.replace(/\D/g, '')
  if (/^[78]9\d{9}$/.test(digits)) reasons.push('российский мобильный номер')
  const msg = message.toLowerCase()
  if (/(whats\s?app|ват[сc]\s?ап|вотсап|в\s+макс\b|max\b)/i.test(msg)) reasons.push('просит писать в мессенджер')
  const withoutPhones = msg.replace(/\+?\d[\d\s()-]{8,}/g, '').replace(/[^\p{L}]+/gu, ' ')
  const taskWords = withoutPhones
    .split(' ')
    .filter((w) => w.length > 2 && !/^(если|не|отвечу|отвечаю|ответить|могу|напишите|пишите|отпишите|что|звонок|на|или|здравствуйте|whatsapp|ватсап|ватсап|макс)$/.test(w))
  if (taskWords.length < 3) reasons.push('задача не описана')
  if (type === 'Веб-платформа') reasons.push('тип проекта не меняли')
  return reasons
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = clean(body.name, 100)
    const contact = clean(body.contact, 100)
    const type = clean(body.type, 60)
    const message = clean(body.message, 2000)
    const honeypot = clean(body.website, 200)
    const elapsed = typeof body.elapsed === 'number' ? body.elapsed : 0

    // Бот: заполнил скрытое поле или отправил форму быстрее, чем человек успевает её прочитать.
    // Отвечаем «успешно», чтобы бот не понял, что его отсеяли, но в Telegram ничего не шлём.
    if (honeypot || elapsed < 3000) {
      console.warn('contact: dropped bot submission', { honeypot: !!honeypot, elapsed })
      return NextResponse.json({ success: true }, { status: 200 })
    }

    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Слишком много заявок, попробуйте позже' }, { status: 429 })
    }

    if (!name || !contact) {
      return NextResponse.json({ error: 'Укажите имя и контакт' }, { status: 400 })
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (!botToken || !chatId) {
      console.error('Telegram credentials not configured')
      return NextResponse.json({ error: 'Серверная ошибка конфигурации' }, { status: 500 })
    }

    const reasons = spamReasons(contact, message, type)
    const suspicious = reasons.length >= 3

    const text = [
      suspicious
        ? `⚠️ <b>Похоже на спам</b> (${escapeHtml(reasons.join(', '))})`
        : '<b>Новая заявка с сайта</b>',
      '',
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Контакт:</b> ${escapeHtml(contact)}`,
      type && `<b>Тип проекта:</b> ${escapeHtml(type)}`,
      message && `\n<b>Задача:</b>\n${escapeHtml(message)}`,
      `\n<i>IP: ${escapeHtml(ip)} · заполнено за ${Math.round(elapsed / 1000)} с</i>`,
    ]
      .filter(Boolean)
      .join('\n')

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Подозрительные приходят без звука, чтобы не дёргать ночью
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_notification: suspicious }),
    })

    if (!response.ok) {
      console.error('Telegram API error:', await response.text())
      return NextResponse.json({ error: 'Ошибка при отправке сообщения' }, { status: 500 })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('API route error:', error)
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 })
  }
}
