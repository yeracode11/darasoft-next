'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { nav } from '@/lib/content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-paper/90 backdrop-blur-md' : 'border-transparent bg-paper'
      }`}
    >
      <div className="wrap flex h-[84px] items-center justify-between gap-6">
        <a href="#top" aria-label="Darasoft — на главную" className="flex items-center">
          <Image src="/logo-darasoft.png" alt="Darasoft" width={96} height={68} priority />
        </a>

        <nav className="hidden gap-9 text-[15px] font-medium md:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-teal-dark">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-teal-dark sm:inline-flex"
          >
            Обсудить проект
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink md:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-line md:hidden" aria-label="Мобильная навигация">
          <div className="wrap flex flex-col py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center border-b border-line text-lg font-medium last:border-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
