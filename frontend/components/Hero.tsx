import CountUp from './CountUp'
import Typewriter from './Typewriter'
import { ArrowRight } from './Icons'
import { stats } from '@/lib/content'

export default function Hero() {
  return (
    <section id="top" className="wrap pb-[72px] pt-16 md:pt-[88px]">
      <div className="label mb-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
          Принимаем проекты на январь
        </span>
        <span>Астана · Резидент Astana IT Hub</span>
      </div>

      <h1 className="max-w-[1180px] text-[clamp(44px,7.6vw,116px)] font-semibold leading-[0.96] tracking-[-0.045em] text-balance">
        <Typewriter text={'Разрабатываем софт, на котором держится ваш бизнес'} />
      </h1>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-12">
        <div className="max-w-[520px] flex-[1_1_420px]">
          <p className="mb-8 text-xl leading-normal text-ink-3">
            Веб-платформы, мобильные приложения и интеграции под задачи компании. Стартуем за неделю, первый
            рабочий MVP — через 2–4 недели.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn group bg-teal font-semibold text-ink hover:bg-teal-light">
              Обсудить проект
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a href="#cases" className="btn border border-ink hover:bg-ink hover:text-paper">
              Посмотреть работы
            </a>
          </div>
        </div>

        <dl className="flex border-t border-ink">
          {stats.map((s, i) => (
            <div key={s.label} className={`pt-5 ${i < stats.length - 1 ? 'pr-8 md:pr-10' : ''}`}>
              <dd className="text-5xl font-semibold leading-none tracking-[-0.04em] md:text-[64px]">
                <CountUp to={s.value} />
                {s.suffix}
              </dd>
              <dt className="label mt-2.5 text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
