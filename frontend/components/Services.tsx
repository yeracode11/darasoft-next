import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { services } from '@/lib/content'

export default function Services() {
  return (
    <section id="services" className="wrap py-24 md:py-[120px]">
      <SectionHead
        title="Что мы делаем"
        text="Полный цикл: от анализа и дизайна до запуска и поддержки. Одна команда — без субподрядчиков."
      />
      <ul className="border-t border-ink">
        {services.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={i * 60}
            className="group grid grid-cols-1 items-baseline gap-x-8 gap-y-3 border-b border-line py-8 transition-colors duration-300 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1.3fr)] md:hover:bg-sand"
          >
            <span className="font-mono text-sm text-muted transition-all duration-300 md:group-hover:translate-x-2 md:group-hover:text-teal-dark">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] md:text-[30px]">{s.title}</h3>
            <div>
              <p className="mb-3 text-ink-3">{s.text}</p>
              <span className="font-mono text-[13px] text-muted">{s.tags}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
