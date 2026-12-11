import Image from 'next/image'
import Reveal from './Reveal'
import { partners } from '@/lib/content'

export default function Partners() {
  return (
    <section className="wrap pt-20 md:pt-24" aria-labelledby="partners-title">
      <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="partners-title" className="label text-[13px] text-muted">
          Наши партнёры
        </h2>
      </Reveal>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {partners.map((p, i) => (
          <Reveal
            as="li"
            key={p.name}
            delay={i * 50}
            className="aspect-[3/2]"
          >
            <div
              className="flex h-full w-full items-center justify-center rounded-2xl border border-line transition-transform duration-300 hover:-translate-y-1"
              style={{ background: p.bg }}
            >
              {p.logo ? (
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={p.width}
                  height={p.height}
                  className="max-h-[64%] w-auto max-w-[78%] object-contain"
                />
              ) : (
                <span
                  className="text-[clamp(22px,2.2vw,30px)] font-bold tracking-[0.18em]"
                  style={{ color: p.color }}
                >
                  {p.name}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
