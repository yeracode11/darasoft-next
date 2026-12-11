import Header from '@/components/Header'
import Hero from '@/components/Hero'
import StackStrip from '@/components/StackStrip'
import Partners from '@/components/Partners'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Process from '@/components/Process'
import Benefits from '@/components/Benefits'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StackStrip />
        <Partners />
        <Services />
        <Portfolio />
        <Process />
        <Benefits />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
