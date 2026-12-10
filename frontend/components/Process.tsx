import Reveal from './Reveal'
import { steps } from '@/lib/content'

export default function Process() {
  return (
    <section id="process" className="wrap py-24 md:py-[120px]">
      <Reveal>
        <h2 className="h2 mb-14">Как мы работаем</h2>
      </Reveal>
      <ol className="grid grid-cols-1 border-t border-ink sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          return (
            <Reveal as="li" key={s.title} delay={i * 80} className="pb-8 pr-6 pt-7 lg:pb-0">
              <div className={`mb-6 font-mono text-[13px] lg:mb-10 ${last ? 'text-brand-red-dark' : 'text-muted'}`}>
                Шаг {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mb-2.5 text-[22px] font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[15px] text-muted">{s.text}</p>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
