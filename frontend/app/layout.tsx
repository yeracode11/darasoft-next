import type { Metadata } from 'next'
import '@fontsource-variable/onest'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Google показывает фавикон в выдаче, если он кратен 48 px — поэтому размеры указаны явно
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  title: 'Darasoft — разработка программного обеспечения на заказ',
  description:
    'Веб-платформы, мобильные приложения, облачные решения и интеграции с 1С под задачи бизнеса. Старт за неделю, MVP за 2–4 недели. Резидент Astana IT Hub.',
  keywords:
    'IT аутсорсинг, разработка ПО, веб-разработка, мобильная разработка, облачные решения, интеграция 1С, программное обеспечение на заказ, Астана',
  authors: [{ name: 'Darasoft' }],
  openGraph: {
    title: 'Darasoft — разработка программного обеспечения на заказ',
    description:
      'Веб-платформы, мобильные приложения и интеграции под задачи бизнеса. Старт за неделю, MVP за 2–4 недели.',
    type: 'website',
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Darasoft — разработка ПО на заказ',
    description: 'Веб-платформы, мобильные приложения и интеграции под задачи бизнеса.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        {/* Включает анимации появления только когда JS работает */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
