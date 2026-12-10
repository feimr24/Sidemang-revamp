import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Catalogue } from '@/components/Catalogue'
import { Steps } from '@/components/Steps'
import { Platforms } from '@/components/Platforms'
import { Values } from '@/components/Values'
import { Faq } from '@/components/Faq'
import { CtaBanner } from '@/components/CtaBanner'
import { Footer } from '@/components/Footer'
import { getFaqContent, getPermitCatalogue } from '@/lib/sidemang-api'

export default async function HomePage() {
  const [catalogue, faq] = await Promise.all([getPermitCatalogue(), getFaqContent()])
  const counts = { kelurahan: catalogue.kelurahan.length, kecamatan: catalogue.kecamatan.length }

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
        <Hero counts={counts} />
        <Catalogue catalogue={catalogue} />
        <Steps />
        <Platforms />
        <Values />
        <Faq content={faq} counts={counts} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
