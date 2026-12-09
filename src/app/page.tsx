import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Catalogue } from '@/components/Catalogue'
import { Steps } from '@/components/Steps'
import { Platforms } from '@/components/Platforms'
import { Values } from '@/components/Values'
import { Faq } from '@/components/Faq'
import { CtaBanner } from '@/components/CtaBanner'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <Catalogue />
        <Steps />
        <Platforms />
        <Values />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
