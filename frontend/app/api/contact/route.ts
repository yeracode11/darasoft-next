import { NextRequest, NextResponse } from 'next/server'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = clean(body.name, 100)
    const contact = clean(body.contact, 100)
    const type = clean(body.type, 60)
    const message = clean(body.message, 2000)

    if (!name || !contact) {
      return NextResponse.json({ error: 'Укажите имя и контакт' }, { status: 400 })
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (!botToken || !chatId) {
      console.error('Telegram credentials not configured')
      return NextResponse.json({ error: 'Серверная ошибка конфигурации' }, { status: 500 })
    }

    const text = [
      '<b>Новая заявка с сайта</b>',
      '',
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Контакт:</b> ${escapeHtml(contact)}`,
      type && `<b>Тип проекта:</b> ${escapeHtml(type)}`,
      message && `\n<b>Задача:</b>\n${escapeHtml(message)}`,
    ]
      .filter(Boolean)
      .join('\n')

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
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
