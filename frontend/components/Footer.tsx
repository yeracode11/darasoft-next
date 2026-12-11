import Image from 'next/image'
import { company, contacts, nav } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pb-10 pt-[72px] text-paper">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-8 text-[15px]">
          <nav className="flex flex-wrap gap-7" aria-label="Навигация в подвале">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-teal-light">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap gap-7">
            <a href={contacts.telegramHref} className="transition-colors hover:text-teal-light">
              Telegram
            </a>
            {contacts.instagramHref && (
              <a href={contacts.instagramHref} className="transition-colors hover:text-teal-light">
                Instagram
              </a>
            )}
          </div>
        </div>

        <div
          className="my-[72px] select-none text-[clamp(64px,17.5vw,248px)] font-bold leading-[0.85] tracking-[-0.06em]"
          aria-hidden="true"
        >
          dara<span className="text-teal-light">soft</span>
          <span className="text-brand-red">.</span>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-x-10 gap-y-3 border-t border-ink-3 pt-8 text-sm text-dim md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <p>{company.fullName}</p>
          <p>
            БИН <span className="font-mono">{company.bin}</span>
          </p>
          <p>Юридический адрес: {company.address}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[13px] text-faint">
          <span>© {new Date().getFullYear()} Darasoft. Все права защищены.</span>
          <span className="flex items-center gap-3">
            Резидент
            <Image src="/astanahub.png" alt="Astana IT Hub" width={120} height={32} />
          </span>
        </div>
      </div>
    </footer>
  )
}
