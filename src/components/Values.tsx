import { BadgeCheck, FileSearch, Landmark, ShieldCheck, Wallet } from 'lucide-react'
import markWhite from '@/assets/logo-sidemang-mark-white.png'
import { CONTAINER, SectionHeading, ButtonLink } from './ui'
import { Reveal } from './Reveal'

const VALUES = [
  {
    icon: Landmark,
    title: 'Layanan resmi pemerintah',
    description:
      'Layanan administrasi online dari Pemerintah Kota Palembang, didukung Diskominfo Kota Palembang dan Balai Sertifikasi Elektronik.',
  },
  {
    icon: BadgeCheck,
    title: 'Buat berkas gratis',
    description: 'Pengajuan surat keterangan di kelurahan maupun kecamatan melalui SIDEMANG tidak dipungut biaya.',
  },
  {
    icon: FileSearch,
    title: 'Status berkas yang jelas',
    description: 'Pantau berkas yang sedang diproses, perlu revisi, ditolak, hingga selesai langsung dari aplikasi.',
  },
]

export function Values() {
  return (
    <section id="keunggulan" aria-labelledby="keunggulan-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className={CONTAINER}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal>
            <SectionHeading
              id="keunggulan-title"
              align="left"
              title="Resmi. Gratis."
              subtitle="Mudah dipantau."
              description="SIDEMANG adalah layanan administrasi online dari Pemerintah Kota Palembang yang mempermudah warga mengurus berbagai surat keterangan di tingkat kelurahan dan kecamatan."
            />
            <ButtonLink href="#faq" variant="secondary" withArrow className="mt-9">
              Pelajari lebih lanjut
            </ButtonLink>
          </Reveal>
          <Reveal delay={100}>
            <BrandSeal />
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-16 sm:mt-20">
          <ul className="grid gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="bg-white p-7 sm:p-9">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand-100">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-medium text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/** Brand mark resting on the lime half-disc used throughout SIDEMANG's product imagery. */
function BrandSeal() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[1.1] w-full max-w-[440px]">
      <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-100),transparent)]" />
      <div className="absolute bottom-[4%] left-1/2 aspect-[2/1] w-[84%] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,var(--color-lime)_55%,rgb(233_255_63/0))]" />

      <div className="absolute left-1/2 top-[12%] grid aspect-square w-[46%] -translate-x-1/2 -rotate-6 place-items-center rounded-[30%] bg-[linear-gradient(150deg,#4c86f6_0%,var(--color-brand)_42%,var(--color-violet)_100%)] shadow-[inset_0_2px_0_rgb(255_255_255/0.35),inset_0_-14px_28px_rgb(10_20_60/0.22),0_34px_60px_-24px_rgb(37_107_242/0.7)]">
        <img src={markWhite.src} alt="" width={173} height={254} className="w-[30%]" />
      </div>

      <span className="absolute left-0 top-[36%] inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-ink shadow-[0_0_0_1px_rgb(23_25_29/0.06),0_16px_36px_-18px_rgb(23_25_29/0.35)]">
        <ShieldCheck className="size-4 text-brand" />
        Layanan resmi
      </span>
      <span className="absolute bottom-[16%] right-0 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-ink shadow-[0_0_0_1px_rgb(23_25_29/0.06),0_16px_36px_-18px_rgb(23_25_29/0.35)]">
        <Wallet className="size-4 text-brand" />
        Rp0 biaya berkas
      </span>
    </div>
  )
}
