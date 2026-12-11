import Image from 'next/image'
import Reveal from './Reveal'
import { partners } from '@/lib/content'

function Logo({ p }: { p: (typeof partners)[number] }) {
  return (
    <div className="flex h-16 items-center opacity-55 transition-opacity duration-300 hover:opacity-100">
      {p.logo ? (
        <Image
          src={p.logo}
          alt={p.name}
          width={p.width}
          height={p.height}
          style={{ height: p.h, width: 'auto' }}
        />
      ) : (
        <span className="font-bold leading-none tracking-[0.22em] text-ink" style={{ fontSize: p.h }}>
          {p.name}
        </span>
      )}
    </div>
  )
}

/** Лента одноцветных логотипов. Копии нужны только для бесшовной прокрутки. */
export default function Partners() {
  return (
    <section className="border-b border-line py-14 md:py-16" aria-labelledby="partners-title">
      <Reveal className="wrap mb-8">
        <h2 id="partners-title" className="label text-[13px] text-muted">
          Нам доверяют
        </h2>
      </Reveal>
      <div className="partners-marquee overflow-hidden">
        <ul className="marquee-track partners-track flex w-max items-center gap-14 md:gap-20">
          {partners.map((p) => (
            <li key={p.name} className="shrink-0">
              <Logo p={p} />
            </li>
          ))}
          {/* Ещё три копии: лента должна быть шире самого широкого экрана, иначе справа появится пустота */}
          {[1, 2, 3].flatMap((n) =>
            partners.map((p) => (
              <li key={`dup${n}-${p.name}`} className="marquee-dup shrink-0" aria-hidden="true">
                <Logo p={p} />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  )
}
