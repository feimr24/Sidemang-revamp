import type { CSSProperties } from 'react'
import { BadgeCheck, CircleCheck, Files, Landmark, Send } from 'lucide-react'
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
  'animate-rise absolute rounded-[14px] border border-white/90 bg-white/95 p-2 text-left shadow-[0_2px_5px_rgb(31_55_98/0.06),0_12px_32px_-12px_rgb(31_55_98/0.3)] backdrop-blur-sm sm:rounded-[20px] sm:p-3.5'

const overlayIcon = 'grid size-7 shrink-0 place-items-center rounded-lg sm:size-9 sm:rounded-xl'

function HeroOverlays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-40 select-none">
      <div
        className="animate-rise absolute -top-3 right-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/90 bg-white/95 py-1 pr-2.5 pl-1.5 text-[10px] font-medium text-ink-2 shadow-[0_6px_20px_-9px_rgb(31_55_98/0.35)] sm:-top-4 sm:right-[4%] sm:gap-2 sm:pr-3.5 sm:text-xs"
        style={delay(360)}
      >
        <span className="grid size-5 place-items-center rounded-full bg-lime/65 text-ink sm:size-6">
          <Files className="size-3 sm:size-3.5" />
        </span>
        <span>
          <strong className="font-semibold text-ink">{SURAT_KELURAHAN.length}</strong> surat kelurahan
        </span>
        <span className="size-1 rounded-full bg-brand-200" />
        <span>
          <strong className="font-semibold text-ink">{SURAT_KECAMATAN.length}</strong> surat kecamatan
        </span>
      </div>

      <div
        className={cx(
          overlayCard,
          '-left-[5%] top-[17%] flex items-center gap-1.5 sm:-left-[8%] sm:top-[23%] sm:gap-2.5 lg:-left-[10%]',
        )}
        style={delay(460)}
      >
        <span className={cx(overlayIcon, 'bg-success-50 text-success')}>
          <CircleCheck className="size-4 sm:size-[18px]" />
        </span>
        <span>
          <span className="block text-[11px] leading-tight font-semibold text-ink sm:text-[13px]">
            Berkas selesai
          </span>
          <span className="mt-0.5 block text-[10px] leading-tight text-muted sm:text-xs">
            Surat <span className="hidden sm:inline">Keterangan </span>Domisili
          </span>
        </span>
      </div>

      <div
        className={cx(
          overlayCard,
          '-right-[5%] top-[24%] w-[138px] sm:-right-[8%] sm:top-[31%] sm:w-[232px] md:top-[35%] lg:-right-[11%] lg:top-[36%]',
        )}
        style={delay(560)}
      >
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <span className={cx(overlayIcon, 'bg-brand-50 text-brand')}>
            <Send className="size-3.5 sm:size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] leading-tight font-semibold text-ink sm:text-[13px]">Verifikasi berkas</p>
            <p className="mt-0.5 hidden text-[11px] leading-tight text-muted sm:block">Diproses operator kelurahan</p>
          </div>
        </div>
        <div className="mt-1 flex items-center gap-2 sm:mt-2.5">
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-brand-100 sm:h-1.5">
            <span className="block h-full w-4/5 rounded-full bg-linear-to-r from-brand to-violet" />
          </span>
          <span className="text-[10px] leading-none font-semibold text-brand tabular-nums sm:text-xs">80%</span>
        </div>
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

      <div className="pt-24 sm:pt-28 lg:pt-32">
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
            className="animate-rise relative z-30 h-auto w-full select-none [mask-image:linear-gradient(to_bottom,#000_34%,transparent_68%)]"
            style={delay(120)}
          />

          <HeroOverlays />
        </div>

        {/* Copy overlaps the faded lower part of the monitor, as in Pluang's product heroes. */}
        <div className={cx(CONTAINER, 'relative z-40 -mt-[88px] text-center sm:-mt-[140px] md:-mt-[188px] lg:-mt-[244px]')}>
          <p
            className="animate-rise inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full bg-white/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur"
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
            className="animate-rise mx-auto mt-6 font-display text-[30px] font-normal leading-[1.18] tracking-[-0.02em] text-ink text-balance sm:text-[46px] md:text-[52px] lg:text-[58px]"
            style={delay(260)}
          >
            Urusan Administrasi Pemerintahan{' '}
            <span className="text-faint sm:block">Kota Palembang di Satu Aplikasi</span>
          </h1>

          <p
            className="animate-rise mx-auto mt-6 max-w-[580px] text-[17px] leading-relaxed text-muted text-balance sm:text-lg"
            style={delay(320)}
          >
            Buat surat keterangan online di Kelurahan dan Kecamatan.
          </p>

          <div
            className="animate-rise mx-auto mt-9 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
            style={delay(380)}
          >
            <ButtonLink href={LINKS.register} size="lg" withArrow>
              Buat Akun Sekarang
            </ButtonLink>
            <ButtonLink href="#layanan" variant="secondary" size="lg">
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
