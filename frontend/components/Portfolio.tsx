import Image from 'next/image'
import Link from 'next/link'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { ArrowUpRight } from './Icons'
import { cases } from '@/lib/cases'

export default function Portfolio() {
  return (
    <section id="cases" className="bg-ink py-24 text-paper md:py-[120px]">
      <div className="wrap">
        <SectionHead title="Проекты" text="Продукты, которые уже работают у наших клиентов." dark />
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-2">
          {cases.map((c, i) => (
            <Reveal as="article" key={c.slug} delay={(i % 2) * 100}>
              <Link href={`/cases/${c.slug}`} className="group flex flex-col gap-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-2">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-sm text-faint">
                    {c.category.split(' · ')[0]}
                  </div>
                )}
                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-teal text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 motion-safe:translate-y-1 motion-safe:group-hover:translate-y-0">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="label text-dim">{c.category}</div>
              <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] md:text-[28px]">{c.title}</h3>
              <div className="font-mono text-[13px] text-teal-light">{c.stack}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
