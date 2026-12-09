import type { ReactNode } from 'react'
import { ArrowUpRight, Building2, FileText, Landmark, Lock } from 'lucide-react'
import kelkecPhones from '@/assets/kelkec-phones.webp'
import produkKecKel from '@/assets/produk-kec-kel.webp'
import { LINKS } from '@/lib/content'
import { StoreBadges } from './StoreBadges'
import { CONTAINER, Eyebrow, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'

const card = 'relative flex h-full flex-col overflow-hidden rounded-[28px] ring-1 ring-line'

export function Platforms() {
  return (
    <section id="aplikasi" aria-labelledby="aplikasi-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeading id="aplikasi-title" title="Urus berkas lebih fleksibel." subtitle="Kapan pun, di mana pun." />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal className="md:col-span-2 lg:col-span-1">
            <article
              className={cx(card, 'min-h-[500px] bg-[linear-gradient(125deg,var(--color-brand-100),#f4f4f4_58%,#f4f4f4)] lg:min-h-[540px]')}
            >
              <div className="relative z-10 max-w-[25rem] p-7 sm:p-9">
                <Eyebrow>Aplikasi mobile</Eyebrow>
                <h3 className="mt-3 text-[22px] font-medium leading-snug text-ink text-balance">
                  Ajukan dan pantau berkas langsung dari genggaman
                </h3>
                <StoreBadges size="sm" className="mt-6" />
              </div>
              <img
                src={kelkecPhones.src}
                alt="Aplikasi SIDEMANG: detail berkas selesai, formulir berkas kelurahan, dan konfirmasi surat terkirim"
                width={1600}
                height={1287}
                loading="lazy"
                draggable={false}
                className="mask-fade-top-left pointer-events-none mt-auto w-[94%] select-none self-end sm:w-[72%] md:w-[60%] lg:w-[86%]"
              />
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className={cx(card, 'min-h-[460px] bg-[linear-gradient(160deg,var(--color-violet-50),#f4f4f4_62%)] lg:min-h-[540px]')}>
              <CardHeader eyebrow="Website" title="Akses lewat browser, tanpa perlu instal aplikasi">
                <CardArrow href={LINKS.login} label="Buka SIDEMANG versi web" />
              </CardHeader>
              <div className="mt-auto px-6 sm:px-7">
                <BrowserMock />
              </div>
            </article>
          </Reveal>

          <Reveal delay={160}>
            <article className={cx(card, 'min-h-[460px] bg-[linear-gradient(-125deg,var(--color-mint-50),#f4f4f4_62%)] lg:min-h-[540px]')}>
              <CardHeader eyebrow="Status berkas" title="Lihat berkas revisi, selesai, dan ditolak di satu tempat">
                <CardArrow href={LINKS.login} label="Masuk untuk melihat status berkas" />
              </CardHeader>
              <div className="relative mt-auto h-[340px] overflow-hidden lg:h-[330px]">
                <img
                  src={produkKecKel.src}
                  alt="Menu Berkas Revisi, Berkas Selesai, Berkas Ditolak, dan Berkas Pribadi di aplikasi SIDEMANG"
                  width={800}
                  height={1059}
                  loading="lazy"
                  draggable={false}
                  className="mask-fade-top pointer-events-none absolute left-1/2 top-0 w-[min(92%,330px)] max-w-none -translate-x-1/2 select-none"
                />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CardHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="relative z-10 flex items-start justify-between gap-4 p-7 sm:p-8">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-3 text-xl font-medium leading-snug text-ink text-balance">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function CardArrow({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink shadow-[0_0_0_1px_var(--color-line)] transition-[background-color,color,scale,box-shadow] duration-150 ease-out hover:bg-brand hover:text-white hover:shadow-none active:scale-[0.95]"
    >
      <ArrowUpRight
        aria-hidden
        className="size-[18px] transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px"
      />
    </a>
  )
}

const RECENT = [
  { name: 'Surat Keterangan Domisili', status: 'Diproses', tone: 'bg-warning-50 text-warning' },
  { name: 'Formulir Pengantar Nikah', status: 'Selesai', tone: 'bg-success-50 text-success' },
  { name: 'Surat Keterangan Berobat', status: 'Revisi', tone: 'bg-brand-50 text-brand-deep' },
]

/** Lightweight HTML rendition of the SIDEMANG web dashboard. Decorative only. */
function BrowserMock() {
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-t-2xl bg-white shadow-[0_0_0_1px_rgb(23_25_29/0.06),0_-16px_44px_-24px_rgb(23_25_29/0.3)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="flex h-6 flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-surface px-2 text-[11px] text-muted">
          <Lock className="size-3 shrink-0" />
          sidemang.palembang.go.id
        </span>
      </div>
      <div className="space-y-5 p-4 sm:p-5">
        <div>
          <p className="text-[12px] font-semibold text-ink">Buat Berkas di Kecamatan atau Kelurahan</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {[
              { icon: Landmark, label: 'Berkas Kecamatan' },
              { icon: Building2, label: 'Berkas Kelurahan' },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[11px] font-medium text-ink-2 ring-1 ring-line"
              >
                <Icon className="size-4 text-teal" />
                {label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-ink">Berkas Terbaru</p>
            <span className="text-[11px] font-medium text-teal">Lihat Semua</span>
          </div>
          <ul className="mt-1.5 divide-y divide-line">
            {RECENT.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5 py-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface text-teal">
                  <FileText className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[11.5px] text-ink-2">{item.name}</span>
                <span className={cx('shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium', item.tone)}>
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
