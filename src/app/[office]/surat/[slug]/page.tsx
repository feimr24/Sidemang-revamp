import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowUpRight, ChevronRight, FileText, Landmark, MapPin, MessageCircle, ScanSearch, Upload } from 'lucide-react'
import logo from '@/assets/logo-sidemang.png'
import { RequirementChecklist } from '@/components/RequirementChecklist'
import { ButtonLink, CONTAINER, cx } from '@/components/ui'
import { LINKS, SITE_URL } from '@/lib/content'
import { suratDetails, type SuratDetail } from '@/lib/surat-details'
import './surat.css'

type PageProps = { params: Promise<{ office: string; slug: string }> }

const applicationUrl = `${SITE_URL}/login`

export const dynamicParams = false

export function generateStaticParams() {
  return suratDetails.map(({ office, slug }) => ({ office, slug }))
}

async function getDetail(params: PageProps['params']) {
  const { office, slug } = await params
  const detail = suratDetails.find((surat) => surat.office === office && surat.slug === slug)
  if (!detail) notFound()
  return detail
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const detail = await getDetail(params)
  return {
    title: `${detail.title} · ${detail.officeLabel} | SIDEMANG`,
    description: detail.description,
  }
}

function getApplicationSteps(detail: SuratDetail) {
  return [
    {
      icon: FileText,
      title: 'Siapkan dokumen',
      description: 'Siapkan salinan dokumen pada daftar persyaratan untuk diunggah.',
    },
    {
      icon: Upload,
      title: 'Isi formulir di SIDEMANG',
      description: `Masuk, pilih surat di layanan ${detail.office}, lalu unggah dokumen dan kirim pengajuan.`,
    },
    {
      icon: ScanSearch,
      title: 'Pantau dan ambil surat',
      description: `Cek status pengajuan di SIDEMANG. Setelah surat disetujui, ambil di kantor ${detail.office} tujuan.`,
    },
  ]
}

export default async function SuratDetailPage({ params }: PageProps) {
  const detail = await getDetail(params)
  const steps = getApplicationSteps(detail)
  return (
    <div className="surat-detail min-h-screen bg-brand-50/60" id="top">
      <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150">
        <div className={cx(CONTAINER, 'flex min-h-[var(--surat-nav-height)] items-center justify-between gap-2 sm:gap-4')}>
          <a href="/" aria-label="SIDEMANG, kembali ke beranda" className="shrink-0 rounded-md">
            <img src={logo.src} alt="SIDEMANG" width={147} height={32} className="h-7 w-auto sm:h-8" />
          </a>
          <nav aria-label="Navigasi layanan" className="flex items-center gap-1 text-sm font-medium text-ink-2">
            <a href="/" className="rounded-full px-3 py-2.5 transition-colors hover:bg-ink/5 hover:text-ink">Beranda</a>
            <a href="#persyaratan" className="hidden rounded-full px-3 py-2.5 transition-colors hover:bg-ink/5 hover:text-ink sm:block">Persyaratan</a>
            <a href="#cara-mengajukan" className="hidden rounded-full px-3 py-2.5 transition-colors hover:bg-ink/5 hover:text-ink sm:block">Cara mengajukan</a>
          </nav>
          <ButtonLink href={LINKS.whatsapp} variant="secondary" size="sm" className="gap-1.5 px-3 max-[359px]:size-10 max-[359px]:px-0 sm:px-5">
            <MessageCircle aria-hidden className="size-4" />
            <span className="max-[359px]:sr-only">Bantuan</span>
          </ButtonLink>
        </div>
      </header>

      <main className={cx(CONTAINER, 'pb-16 sm:pb-24')}>
        <nav aria-label="Jejak navigasi" className="flex flex-wrap items-center gap-x-2 gap-y-1 py-6 text-xs text-muted sm:py-8 sm:text-sm">
          <a href="/" className="hover:text-brand-deep">Beranda</a>
          <ChevronRight aria-hidden className="size-3.5" />
          <a href="/#layanan" className="hover:text-brand-deep">Layanan surat</a>
          <ChevronRight aria-hidden className="size-3.5" />
          <span aria-current="page" className="font-medium text-ink">{detail.subject}</span>
        </nav>

        <section aria-labelledby="surat-title" className="surat-hero grid items-center gap-0 overflow-hidden rounded-[30px] border border-brand-200/60 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative z-10 px-6 pt-9 pb-6 sm:px-12 sm:pt-12 lg:py-16">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-brand-deep ring-1 ring-brand-200/65">
              <Landmark aria-hidden className="size-4" />
              Layanan {detail.officeLabel}
            </p>
            <h1 id="surat-title" className="mt-6 font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-[1.08] tracking-[-.05em] text-ink">
              {detail.prefix} <span className="block text-brand">{detail.subject}</span>
            </h1>
            <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-muted sm:text-lg">
              {detail.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <ButtonLink href={applicationUrl} className="max-sm:px-3 max-sm:text-sm">
                Ajukan surat <ArrowUpRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="#persyaratan" variant="secondary" className="max-sm:px-3 max-sm:text-sm">
                Cek persyaratan <ArrowDown aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </div>
          <div aria-hidden="true" className="surat-art">
            <div className="surat-orbit surat-orbit-outer" />
            <div className="surat-orbit surat-orbit-inner" />
            <div className="surat-document-shadow" />
            <div className="surat-document">
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-10 place-items-center rounded-[13px] bg-brand text-white"><FileText className="size-5" /></span>
                <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold text-brand-deep">{detail.officeLabel}</span>
              </div>
              <div className="mt-4">
                <p className="text-[10px] font-medium text-muted">{detail.prefix}</p>
                <p className="mt-0.5 line-clamp-2 font-display text-[clamp(1rem,2.5vw,1.75rem)] leading-tight text-ink [overflow-wrap:anywhere]">{detail.subject}</p>
              </div>
              <span className="mt-4 block h-1.5 w-[76%] rounded-full bg-brand-100" />
              <span className="mt-1.5 block h-1.5 w-[54%] rounded-full bg-brand-100" />
            </div>
            <div className="surat-location">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-ink"><MapPin className="size-4" /></span>
              <span className="pr-1">
                <span className="block text-[10px] text-muted">Wilayah layanan</span>
                <span className="block text-sm font-semibold text-ink">Kota Palembang</span>
              </span>
            </div>
          </div>
        </section>

        <div className="mt-7 grid grid-cols-1 items-start gap-5 lg:mt-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          <RequirementChecklist key={detail.path} requirements={detail.requirements} />

          <aside aria-labelledby="apply-title" className="surat-application rounded-[26px] border border-brand-200/70 bg-[linear-gradient(150deg,white,var(--color-brand-50))] p-6 sm:p-8">
            <div aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-brand-100 text-brand-deep">
              <Upload className="size-5" />
            </div>
            <h2 id="apply-title" className="mt-4 font-display text-[24px] leading-snug tracking-tight text-ink">Siap mengajukan surat?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">Masuk ke SIDEMANG untuk mengisi formulir dan mengunggah dokumen persyaratan.</p>
            <ButtonLink href={applicationUrl} size="md" className="mt-5 w-full max-sm:px-3 max-sm:text-sm">
              Masuk untuk mengajukan <ArrowUpRight aria-hidden className="size-4" />
            </ButtonLink>
            <p className="mt-3 text-center text-sm text-muted">
              Belum punya akun? <a href={`${SITE_URL}/register`} className="font-semibold text-brand-deep hover:underline">Daftar di SIDEMANG</a>
            </p>
          </aside>
        </div>

        <section id="cara-mengajukan" aria-labelledby="steps-title" className="mt-10 sm:mt-14">
          <h2 id="steps-title" className="font-display text-[27px] tracking-[-.025em] text-ink sm:text-[32px]">Cara mengajukan surat</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3 sm:mt-6">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-deep"><Icon className="size-5" /></span>
                  <span aria-hidden="true" className="font-display text-2xl text-brand-deep">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-200/70 pt-6 text-sm sm:mt-10">
          <p className="text-muted">Butuh bantuan terkait pengajuan?</p>
          <a href={LINKS.whatsapp} className="inline-flex items-center gap-2 font-semibold text-brand-deep hover:underline">
            <MessageCircle aria-hidden className="size-4" /> WhatsApp SIDEMANG <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </footer>
      </main>
    </div>
  )
}
