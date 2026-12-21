'use client'

import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { contacts, projectTypes } from '@/lib/content'

type Status = 'idle' | 'sending' | 'success' | 'error'

const field =
  'h-[52px] w-full rounded-xl border border-ink-3 bg-ink-2 px-4 text-base text-paper outline-none transition-colors placeholder:text-faint focus:border-teal'

export default function Contact() {
  const [type, setType] = useState(projectTypes[0])
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  // Когда форма появилась на экране: боты заполняют её быстрее человека
  const openedAt = useRef(0)
  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          contact: data.get('contact'),
          message: data.get('message'),
          type,
          website: data.get('website'),
          elapsed: Date.now() - openedAt.current,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Не удалось отправить заявку')
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Не удалось отправить заявку')
    }
  }

  return (
    <section id="contact" className="bg-teal py-24 text-ink md:py-[120px]">
      <div className="wrap flex flex-wrap gap-16">
        <Reveal className="flex flex-[1_1_400px] flex-col justify-between gap-12">
          <h2 className="text-[clamp(44px,6vw,88px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Готовы начать проект?
          </h2>
          <div className="flex flex-col gap-2.5 text-xl font-medium">
            <a href={contacts.phoneHref} className="w-fit underline-offset-4 hover:underline">
              {contacts.phone}
            </a>
            <a href={`mailto:${contacts.email}`} className="w-fit underline-offset-4 hover:underline">
              {contacts.email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex-[1_1_480px]">
          <form
            onSubmit={onSubmit}
            className="relative flex flex-col gap-6 rounded-3xl bg-ink p-6 text-paper sm:p-10"
            aria-describedby="form-status"
          >
            {/* Ловушка для ботов: поле не видно людям, но боты его заполняют */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Сайт компании
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <fieldset>
              <legend className="label mb-3 text-dim">Что нужно сделать</legend>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((t) => {
                  const on = t === type
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setType(t)}
                      className={`h-11 rounded-full border px-[18px] text-[15px] transition-colors ${
                        on
                          ? 'border-paper bg-paper font-medium text-ink'
                          : 'border-[#4A4844] text-paper hover:border-paper'
                      }`}
                    >
                      {t}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2 text-sm text-dim">
              Имя
              <input name="name" required autoComplete="name" placeholder="Как к вам обращаться" className={field} />
            </label>
            <label className="flex flex-col gap-2 text-sm text-dim">
              Телефон или Telegram
              <input
                name="contact"
                required
                autoComplete="tel"
                placeholder="+7 ___ ___ __ __"
                className={field}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-dim">
              Пара слов о задаче
              <textarea
                name="message"
                rows={3}
                placeholder="Что хотите сделать и к какому сроку"
                className={`${field} h-auto resize-y py-3.5`}
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="h-14 rounded-full bg-brand-red text-[17px] font-semibold text-ink transition-colors hover:bg-[#FF4A47] disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
            </button>

            <p id="form-status" role="status" aria-live="polite" className="text-[13px] text-faint">
              {status === 'success' && <span className="text-teal-light">Заявка отправлена. Ответим в течение рабочего дня.</span>}
              {status === 'error' && (
                <span className="text-[#FF8A88]">
                  {error}. Позвоните или напишите нам на почту.
                </span>
              )}
              {(status === 'idle' || status === 'sending') && 'Ответим в течение рабочего дня.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
