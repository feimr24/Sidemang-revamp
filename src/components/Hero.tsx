import type { CSSProperties } from 'react'
import { BadgeCheck, Check, Files, Landmark, ScanSearch } from 'lucide-react'
import heroOrnament from '@/assets/hero-sidemang-ornament.svg'
import mockupPc from '@/assets/mockup-sidemang-pc.webp'
import logoPemkot from '@/assets/logo-pemkot-palembang.png'
import logoDiskominfo from '@/assets/logo-diskominfo.png'
import logoBsre from '@/assets/logo-bsre.png'
import logoDisdukcapil from '@/assets/logo-disdukcapil.png'
import { LINKS, SURAT_KECAMATAN, SURAT_KELURAHAN } from '@/lib/content'
import { ButtonLink, CONTAINER, cx } from './ui'

const SUPPORTERS = [
  { src: logoPemkot.src, alt: 'Pemerintah Kota Palembang', width: 134 },
  { src: logoDiskominfo.src, alt: 'Dinas Komunikasi dan Informatika Kota Palembang', width: 222 },
  { src: logoBsre.src, alt: 'Balai Sertifikasi Elektronik', width: 101 },
  { src: logoDisdukcapil.src, alt: 'Dinas Kependudukan dan Pencatatan Sipil Kota Palembang', width: 249 },
]

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

const overlayCard =
  'animate-rise absolute rounded-[14px] border border-white/90 bg-white/95 p-2.5 text-left shadow-[0_2px_5px_rgb(31_55_98/0.06),0_12px_32px_-12px_rgb(31_55_98/0.3)] backdrop-blur-sm sm:rounded-[20px] sm:p-3.5'

const overlayIcon = 'grid size-7 shrink-0 place-items-center rounded-lg sm:size-9 sm:rounded-xl'

function HeroOverlays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-40 select-none">
      <div
        className={cx(
          overlayCard,
          '-right-[8%] top-[29%] w-[128px] sm:-right-[10%] sm:top-[22%] sm:w-[152px] md:-right-[12%] md:top-[27%] lg:-right-[16%] lg:top-[31%]',
        )}
        style={delay(360)}
      >
        <p className="flex items-center gap-1.5 text-[10px] font-semibold text-ink sm:text-xs">
          <Files className="size-3 text-brand sm:size-3.5" />
          Jenis surat
        </p>
        <dl className="mt-1.5 grid grid-cols-2 divide-x divide-line text-center sm:mt-2">
          <div className="flex flex-col items-center gap-0.5">
            <dt className="text-[9px] leading-tight font-medium text-muted sm:text-[10px]">Kelurahan</dt>
            <dd className="order-first text-lg leading-none font-semibold text-brand-deep tabular-nums sm:text-2xl">
              {SURAT_KELURAHAN.length}
            </dd>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <dt className="text-[9px] leading-tight font-medium text-muted sm:text-[10px]">Kecamatan</dt>
            <dd className="order-first text-lg leading-none font-semibold text-success tabular-nums sm:text-2xl">
              {SURAT_KECAMATAN.length}
            </dd>
          </div>
        </dl>
      </div>

      <div
        className={cx(
          overlayCard,
          '-left-[8%] top-[22%] w-[167px] sm:-left-[11%] sm:top-[26%] sm:w-[232px] md:-left-[13%] lg:-left-[14%] lg:top-[27%]',
        )}
        style={delay(460)}
      >
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className={cx(overlayIcon, 'bg-brand-50 text-brand')}>
            <ScanSearch className="size-4 sm:size-[18px]" />
          </span>
          <div>
            <p className="text-[11px] leading-tight font-semibold text-ink sm:text-[13px]">Pantau berkas</p>
            <p className="mt-0.5 text-[10px] leading-tight text-muted sm:text-xs">Cek status kapan saja</p>
          </div>
        </div>

        <ol className="relative isolate mt-2 grid grid-cols-3 text-[9px] leading-tight font-medium sm:mt-3 sm:text-[10px]">
          <li className="relative flex flex-col items-center gap-1 text-ink-2">
            <span className="absolute top-2 left-1/2 -z-10 h-px w-full bg-brand-200" />
            <span className="grid size-4 place-items-center rounded-full bg-brand text-white">
              <Check className="size-2.5" strokeWidth={2.5} />
            </span>
            Diajukan
          </li>
          <li className="relative flex flex-col items-center gap-1 font-semibold text-brand-deep">
            <span className="absolute top-2 left-1/2 -z-10 h-px w-full bg-line" />
            <span className="grid size-4 place-items-center rounded-full border border-brand-200 bg-brand-50">
              <span className="size-1.5 rounded-full bg-brand" />
            </span>
            Diproses
          </li>
          <li className="flex flex-col items-center gap-1 text-muted">
            <span className="size-4 rounded-full border border-line bg-surface" />
            Selesai
          </li>
        </ol>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_62%_at_50%_0%,#d7e4fd_0%,var(--color-brand-50)_42%,#fff_78%)]" />
        <div className="absolute -left-40 -top-40 size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(108_99_255/0.14),transparent)]" />
        <div className="absolute -right-40 -top-24 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(31_135_172/0.12),transparent)]" />
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_20%,transparent_75%)]" />
      </div>

      <div className="pt-20 sm:pt-24 lg:pt-28">
        <div className="relative mx-auto w-[300px] max-w-[80vw] sm:w-[450px] md:w-[576px] lg:w-[720px]">
          <div
            aria-hidden
            className="absolute inset-x-[-10%] top-[4%] h-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(37_107_242/0.2),transparent)] blur-2xl"
          />

          <img
            src={heroOrnament.src}
            alt=""
            width={1440}
            height={346}
            fetchPriority="low"
            draggable={false}
            className="animate-rise mask-fade-bottom pointer-events-none absolute -top-[12%] left-1/2 z-10 h-auto w-[min(152vw,1320px)] max-w-none -translate-x-1/2 select-none sm:-top-[7%] sm:w-[min(122vw,1320px)] lg:-top-[9%] lg:w-[min(112vw,1320px)] xl:-top-[6%]"
            style={delay(220)}
          />

          <img
            src={mockupPc.src}
            alt="Dasbor SIDEMANG Kelurahan & Kecamatan pada layar komputer"
            width={1013}
            height={784}
            fetchPriority="high"
            draggable={false}
            className="animate-rise relative z-30 h-auto w-full select-none [mask-image:linear-gradient(to_bottom,#000_34%,transparent_63%)]"
            style={delay(120)}
          />

          <HeroOverlays />
        </div>

        {/* Copy overlaps the faded lower part of the monitor, as in Pluang's product heroes. */}
        <div className={cx(CONTAINER, 'relative z-40 -mt-[clamp(48px,calc(30vw-48px),64px)] text-center sm:-mt-[130px] md:-mt-[190px] lg:-mt-[264px]')}>
          <p
            className="animate-rise mx-auto flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full bg-white/80 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.1em] sm:text-[11px] sm:tracking-[0.14em] text-muted shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur"
            style={delay(200)}
          >
            <span className="inline-flex items-center gap-1.5">
              <Landmark aria-hidden className="size-3.5 text-brand" />
              <span className="sm:hidden">Layanan resmi Pemkot Palembang</span>
              <span className="hidden sm:inline">Layanan resmi Pemerintah Kota Palembang</span>
            </span>
            <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <BadgeCheck aria-hidden className="size-3.5 text-brand" />
              Buat berkas gratis
            </span>
          </p>

          <h1
            id="hero-title"
            className="animate-rise mx-auto mt-3 font-display text-[26px] font-normal leading-[1.14] tracking-[-0.02em] text-ink text-balance min-[375px]:text-[30px] sm:text-[42px] lg:text-[56px]"
            style={delay(260)}
          >
            Urusan Administrasi Pemerintahan{' '}
            <span className="text-faint sm:block">Kota Palembang di Satu Aplikasi</span>
          </h1>

          <p
            className="animate-rise mx-auto mt-3 max-w-[580px] text-[15px] leading-relaxed text-muted text-balance sm:mt-4 sm:text-lg"
            style={delay(320)}
          >
            Buat surat keterangan online di Kelurahan dan Kecamatan.
          </p>

          <div
            className="animate-rise mx-auto mt-5 flex max-w-sm flex-col items-stretch justify-center gap-2 sm:mt-7 sm:max-w-none sm:flex-row sm:items-center sm:gap-3"
            style={delay(380)}
          >
            <ButtonLink href={LINKS.register} size="lg" withArrow className="max-sm:h-11 max-sm:text-sm">
              Buat Akun Sekarang
            </ButtonLink>
            <ButtonLink href="#layanan" variant="secondary" size="lg" className="max-sm:h-11 max-sm:text-sm">
              Lihat Surat Keterangan
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className={cx(CONTAINER, 'pb-20 pt-16 sm:pb-24 sm:pt-20')}>
        <p className="text-center text-sm text-muted">Didukung oleh</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {SUPPORTERS.map((logo) => (
            <li key={logo.alt}>
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={40}
                loading="lazy"
                className="h-8 w-auto sm:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
