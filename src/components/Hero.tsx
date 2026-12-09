import type { CSSProperties } from 'react'
import {
  BadgeCheck,
  CircleCheck,
  FileText,
  Globe,
  HandHeart,
  Heart,
  House,
  IdCard,
  KeyRound,
  Landmark,
  MapPin,
  Receipt,
  ScrollText,
  Send,
  Stamp,
  Stethoscope,
  Users,
  type LucideIcon,
} from 'lucide-react'
import mockupPc from '@/assets/mockup-sidemang-pc.webp'
import logoPemkot from '@/assets/logo-pemkot-palembang.png'
import logoDiskominfo from '@/assets/logo-diskominfo.png'
import logoBsre from '@/assets/logo-bsre.png'
import logoDisdukcapil from '@/assets/logo-disdukcapil.png'
import { LINKS, SURAT_KECAMATAN, SURAT_KELURAHAN } from '@/lib/content'
import { ButtonLink, CONTAINER, cx } from './ui'

const SUPPORTERS = [
  { src: logoPemkot, alt: 'Pemerintah Kota Palembang', width: 134 },
  { src: logoDiskominfo, alt: 'Dinas Komunikasi dan Informatika Kota Palembang', width: 222 },
  { src: logoBsre, alt: 'Balai Sertifikasi Elektronik', width: 101 },
  { src: logoDisdukcapil, alt: 'Dinas Kependudukan dan Pencatatan Sipil Kota Palembang', width: 249 },
]

type Tone = 'brand' | 'deep' | 'white' | 'lime' | 'violet' | 'teal' | 'mint'

/** Coin faces in the SIDEMANG palette. `edge` paints the coin's thickness. */
const TONES: Record<Tone, { face: string; edge: string; icon: string }> = {
  brand: { face: 'linear-gradient(145deg,#6d9cf8 0%,#256bf2 52%,#1a55cf 100%)', edge: '#1646a9', icon: '#ffffff' },
  deep: { face: 'linear-gradient(145deg,#3a8fd8 0%,#016abf 55%,#01569b 100%)', edge: '#014479', icon: '#ffffff' },
  white: { face: 'linear-gradient(145deg,#ffffff 0%,#f1f4f9 55%,#dde3ed 100%)', edge: '#bfc8d6', icon: '#256bf2' },
  lime: { face: 'linear-gradient(145deg,#f6ffae 0%,#e9ff3f 55%,#cfe41f 100%)', edge: '#a9bc12', icon: '#17191d' },
  violet: { face: 'linear-gradient(145deg,#9a94ff 0%,#6c63ff 55%,#524ae2 100%)', edge: '#3f37b6', icon: '#ffffff' },
  teal: { face: 'linear-gradient(145deg,#5cb7d6 0%,#1f87ac 55%,#176f8f 100%)', edge: '#115570', icon: '#ffffff' },
  mint: { face: 'linear-gradient(145deg,#f1fdf3 0%,#cbefd3 55%,#acdcb8 100%)', edge: '#86bf95', icon: '#0f8500' },
}

/** Each coin stands for a letter type; ordered from the monitor outward on each side. */
const COINS_LEFT: Array<{ icon: LucideIcon; tone: Tone }> = [
  { icon: FileText, tone: 'white' },
  { icon: House, tone: 'brand' },
  { icon: Stethoscope, tone: 'mint' },
  { icon: HandHeart, tone: 'lime' },
  { icon: Heart, tone: 'violet' },
  { icon: IdCard, tone: 'white' },
  { icon: Receipt, tone: 'deep' },
]

const COINS_RIGHT: Array<{ icon: LucideIcon; tone: Tone }> = [
  { icon: Landmark, tone: 'teal' },
  { icon: MapPin, tone: 'white' },
  { icon: Users, tone: 'brand' },
  { icon: Stamp, tone: 'lime' },
  { icon: Globe, tone: 'white' },
  { icon: KeyRound, tone: 'violet' },
  { icon: ScrollText, tone: 'mint' },
]

/* The arc is laid out on a fixed 1440×560 canvas centred on the monitor, then scaled per breakpoint. */
const ARC_WIDTH = 1440
const ARC_CENTER = ARC_WIDTH / 2

const coins = [
  ...COINS_LEFT.map((coin, index) => ({ ...coin, side: -1 as const, step: index })),
  ...COINS_RIGHT.map((coin, index) => ({ ...coin, side: 1 as const, step: index })),
].map(({ icon, tone, side, step }) => {
  const t = step / (COINS_LEFT.length - 1)
  const size = 124 + t * 40
  return {
    icon,
    tone,
    size,
    x: ARC_CENTER + side * (318 + t * 430),
    y: 150 + Math.pow(t, 1.45) * 200,
    // Coins turn their face toward the monitor; outer coins turn more.
    rotate: -side * (26 + t * 26),
    // Inner coins overlap outer ones.
    z: 20 - step,
    delay: 420 + step * 60,
  }
})

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

const chip =
  'rounded-2xl bg-white/95 text-left shadow-[0_0_0_1px_rgb(23_25_29/0.06),0_20px_44px_-18px_rgb(23_25_29/0.3)] backdrop-blur'

function Coin({ icon: Icon, tone, size, rotate }: { icon: LucideIcon; tone: Tone; size: number; rotate: number }) {
  const colors = TONES[tone]
  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size,
        transform: `perspective(900px) rotateY(${rotate}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {Array.from({ length: 7 }, (_, layer) => (
        <span
          key={layer}
          className="absolute inset-0 rounded-full"
          style={{ background: colors.edge, transform: `translateZ(${-(layer + 1) * 2.5}px)` }}
        />
      ))}
      <span
        className="absolute inset-0 grid place-items-center overflow-hidden rounded-full"
        style={{
          background: colors.face,
          boxShadow: 'inset 0 0 0 7px rgb(255 255 255 / 0.22), inset 0 -10px 22px rgb(0 0 0 / 0.12)',
        }}
      >
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgb(255_255_255/0.6),transparent_48%)]" />
        <Icon className="relative size-[40%]" style={{ color: colors.icon }} strokeWidth={1.6} />
      </span>
    </div>
  )
}

function CoinArc() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 h-[560px] origin-top -translate-x-1/2 scale-[0.56] sm:scale-[0.625] md:scale-[0.8] lg:scale-100"
      style={{ width: ARC_WIDTH }}
    >
      {coins.map((coin, index) => (
        <div
          key={index}
          className="animate-coin absolute drop-shadow-[0_22px_26px_rgb(23_25_29/0.22)]"
          style={{
            left: coin.x - coin.size / 2,
            top: coin.y - coin.size / 2,
            zIndex: coin.z,
            ...delay(coin.delay),
          }}
        >
          <Coin icon={coin.icon} tone={coin.tone} size={coin.size} rotate={coin.rotate} />
        </div>
      ))}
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
          <CoinArc />

          <img
            src={mockupPc}
            alt="Dasbor SIDEMANG Kelurahan & Kecamatan pada layar komputer"
            width={1013}
            height={784}
            fetchPriority="high"
            draggable={false}
            className="animate-rise relative z-30 h-auto w-full select-none [mask-image:linear-gradient(to_bottom,#000_34%,transparent_68%)]"
            style={delay(120)}
          />

          <div
            aria-hidden
            className="animate-rise absolute -top-4 right-[6%] z-40 hidden rounded-full bg-lime px-4 py-2 text-[13px] font-medium text-ink shadow-[0_14px_30px_-14px_rgb(23_25_29/0.35)] md:block"
            style={delay(760)}
          >
            {SURAT_KELURAHAN.length} surat kelurahan · {SURAT_KECAMATAN.length} surat kecamatan
          </div>

          <div
            aria-hidden
            className={cx('animate-rise absolute -left-[12%] top-[24%] z-40 hidden items-center gap-3 p-3 pr-5 md:flex', chip)}
            style={delay(840)}
          >
            <span className="grid size-10 place-items-center rounded-xl bg-success-50 text-success">
              <CircleCheck className="size-5" />
            </span>
            <span>
              <span className="block text-[13px] font-medium text-ink">Surat Keterangan Domisili</span>
              <span className="block text-xs text-muted">Berkas selesai · 100%</span>
            </span>
          </div>

          <div
            aria-hidden
            className={cx('animate-rise absolute -right-[14%] top-[28%] z-40 hidden w-[288px] p-4 md:block', chip)}
            style={delay(920)}
          >
            <span className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                <Send className="size-[18px]" />
              </span>
              <span>
                <span className="block text-[13px] font-medium text-ink">Surat berhasil terkirim</span>
                <span className="block text-xs text-muted">Diteruskan ke operator kelurahan</span>
              </span>
            </span>
            <span className="mt-3.5 flex items-center gap-3">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-brand-100">
                <span className="block h-full w-[80%] rounded-full bg-brand" />
              </span>
              <span className="text-xs font-medium tabular-nums text-ink-2">80%</span>
            </span>
          </div>
        </div>

        {/* Copy overlaps the faded lower part of the monitor, as in Pluang's product heroes. */}
        <div className={cx(CONTAINER, 'relative z-40 -mt-[104px] text-center sm:-mt-[140px] md:-mt-[188px] lg:-mt-[244px]')}>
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
            className="animate-rise mx-auto mt-6 max-w-[580px] text-[17px] leading-relaxed text-muted text-pretty sm:text-lg"
            style={delay(320)}
          >
            Layanan yang lengkap, mudah dan cepat. Buat surat keterangan untuk kebutuhan Anda melalui Kelurahan &amp;
            Kecamatan secara online.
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
