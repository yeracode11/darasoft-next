import Image from 'next/image'
import Reveal from './Reveal'
import { partners } from '@/lib/content'

function Tile({ p }: { p: (typeof partners)[number] }) {
  return (
    <div
      className="flex aspect-[3/2] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-line md:w-[240px]"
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
        <span className="text-[28px] font-bold tracking-[0.18em]" style={{ color: p.color }}>
          {p.name}
        </span>
      )}
    </div>
  )
}

/** Бесконечная лента логотипов. Вторая копия нужна только для бесшовной прокрутки. */
export default function Partners() {
  return (
    <section className="pt-20 md:pt-24" aria-labelledby="partners-title">
      <Reveal className="wrap mb-8">
        <h2 id="partners-title" className="label text-[13px] text-muted">
          Наши партнёры
        </h2>
      </Reveal>
      <div className="partners-marquee overflow-hidden">
        <ul className="marquee-track partners-track flex w-max gap-3 hover:[animation-play-state:paused]">
          {partners.map((p) => (
            <li key={p.name}>
              <Tile p={p} />
            </li>
          ))}
          {partners.map((p) => (
            <li key={`dup-${p.name}`} className="marquee-dup" aria-hidden="true">
              <Tile p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
