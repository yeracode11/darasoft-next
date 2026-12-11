import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import { cases, getCase } from '@/lib/cases'
import { SITE_URL } from '@/lib/site'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCase(params.slug)
  if (!c) return {}
  const url = `/cases/${c.slug}`
  return {
    title: c.seoTitle,
    description: c.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: c.seoTitle,
      description: c.seoDescription,
      images: [{ url: c.image, width: 1600, height: 1000, alt: c.imageAlt }],
      locale: 'ru_RU',
    },
    twitter: { card: 'summary_large_image', title: c.seoTitle, description: c.seoDescription, images: [c.image] },
  }
}

export default function CasePage({ params }: Props) {
  const c = getCase(params.slug)
  if (!c) notFound()

  const others = cases.filter((o) => o.slug !== c.slug)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.seoDescription,
      image: `${SITE_URL}${c.image}`,
      inLanguage: 'ru',
      mainEntityOfPage: `${SITE_URL}/cases/${c.slug}`,
      author: { '@type': 'Organization', name: 'Darasoft', url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'Darasoft', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Проекты', item: `${SITE_URL}/#cases` },
        { '@type': 'ListItem', position: 3, name: c.title, item: `${SITE_URL}/cases/${c.slug}` },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <article>
          <header className="wrap pb-12 pt-12 md:pt-16">
            <nav aria-label="Хлебные крошки" className="label mb-10 flex flex-wrap gap-2 text-[13px] text-muted">
              <Link href="/" className="hover:text-ink">
                Главная
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/#cases" className="hover:text-ink">
                Проекты
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{c.title}</span>
            </nav>
            <div className="label mb-5 text-[13px] text-teal-dark">{c.category}</div>
            <h1 className="max-w-[1000px] text-[clamp(40px,6vw,88px)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
              {c.title}
            </h1>
            <p className="mt-8 max-w-[720px] text-xl leading-normal text-ink-3">{c.lead}</p>
          </header>

          <div className="wrap">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink-2">
              <Image src={c.image} alt={c.imageAlt} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="wrap flex flex-wrap gap-x-20 gap-y-12 py-20 md:py-24">
            <aside className="flex-[1_1_260px] lg:max-w-[320px]">
              <dl className="border-t border-ink lg:sticky lg:top-28">
                {c.facts.map((f) => (
                  <div key={f.label} className="border-b border-line py-4">
                    <dt className="label mb-1 text-muted">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="min-w-0 max-w-[720px] flex-[3_1_520px]">
              {c.sections.map((s) => (
                <Reveal as="section" key={s.heading} className="mb-14 last:mb-0">
                  <h2 className="mb-5 text-[30px] font-semibold leading-tight tracking-[-0.03em] md:text-[36px]">
                    {s.heading}
                  </h2>
                  {s.paragraphs?.map((p, i) => (
                    <p key={i} className="mb-5 text-lg leading-relaxed text-ink-3 last:mb-0">
                      {p}
                    </p>
                  ))}
                  {s.bullets && (
                    <ul className="border-t border-line">
                      {s.bullets.map((b, i) => (
                        <li key={i} className="flex gap-5 border-b border-line py-4 text-lg leading-relaxed text-ink-3">
                          <span className="pt-1 font-mono text-[13px] text-teal-dark">{String(i + 1).padStart(2, '0')}</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </article>

        <section className="bg-teal py-20 text-ink">
          <div className="wrap flex flex-wrap items-end justify-between gap-8">
            <h2 className="max-w-[720px] text-[clamp(36px,4.6vw,64px)] font-semibold leading-none tracking-[-0.04em]">
              Нужен похожий проект?
            </h2>
            <Link href="/#contact" className="btn group bg-ink font-semibold text-paper hover:bg-ink-3">
              Обсудить проект
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        <section className="bg-ink py-20 text-paper md:py-24" aria-labelledby="more-cases">
          <div className="wrap">
            <h2 id="more-cases" className="h2 mb-12">
              Другие проекты
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/cases/${o.slug}`} className="group flex flex-col gap-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-2">
                    <Image
                      src={o.image}
                      alt={o.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-teal text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="label text-dim">{o.category}</div>
                  <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">{o.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
