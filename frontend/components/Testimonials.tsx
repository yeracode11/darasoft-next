import Reveal from './Reveal'
import { testimonials } from '@/lib/content'

export default function Testimonials() {
  return (
    <section className="wrap py-24 md:py-[120px]">
      <Reveal>
        <h2 className="h2 mb-14">Клиенты о нас</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal
            as="figure"
            key={t.name}
            delay={i * 100}
            className="flex min-h-[320px] flex-col justify-between gap-10 rounded-[20px] bg-white p-8"
          >
            <blockquote className="text-[19px] leading-normal tracking-[-0.01em]">«{t.text}»</blockquote>
            <figcaption className="flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-paper"
                aria-hidden="true"
              >
                {t.name[0]}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-muted">{t.role}</span>
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
