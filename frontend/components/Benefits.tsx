import Reveal from './Reveal'
import { benefits } from '@/lib/content'

export default function Benefits() {
  return (
    <section className="bg-sand py-24 md:py-[120px]">
      <div className="wrap flex flex-wrap gap-14">
        <Reveal className="flex-[1_1_320px]">
          <h2 className="h2">Почему с нами спокойно</h2>
        </Reveal>
        <div className="grid flex-[2_1_560px] grid-cols-1 gap-10 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 80} className="border-t border-ink pt-5">
              <h3 className="mb-2 text-xl font-semibold tracking-[-0.02em]">{b.title}</h3>
              <p className="text-[15px] text-[#4A4844]">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
