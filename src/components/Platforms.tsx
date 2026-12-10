import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import kelkecPhones from '@/assets/kelkec-phones.webp'
import produkKecKel from '@/assets/produk-kec-kel.webp'
import { LINKS } from '@/lib/content'
import { StoreBadges } from './StoreBadges'
import { CONTAINER, Eyebrow, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'
import { SubmissionPreview } from './SubmissionPreview'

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
              <div className="relative z-10 p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Eyebrow>Aplikasi mobile &amp; Website</Eyebrow>
                    <h3 className="mt-3 text-[22px] font-medium leading-snug text-ink text-balance">
                      Ajukan dan pantau berkas lewat ponsel atau browser
                    </h3>
                  </div>
                  <CardArrow href={LINKS.login} label="Buka SIDEMANG versi web" />
                </div>
                <StoreBadges size="sm" className="mt-6" />
              </div>
              <img
                src={kelkecPhones.src}
                alt="Aplikasi SIDEMANG: detail berkas selesai, formulir berkas kelurahan, dan konfirmasi surat terkirim"
                width={1600}
                height={1287}
                loading="lazy"
                draggable={false}
                className="pointer-events-none mt-auto w-[94%] select-none self-end sm:w-[72%] md:w-[60%] lg:w-[86%]"
              />
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className={cx(card, 'min-h-[460px] bg-[linear-gradient(155deg,var(--color-violet-50),var(--color-brand-100))] lg:min-h-[540px]')}>
              <CardHeader
                eyebrow="Pengurusan berkas"
                title="Proses cepat dan responsif"
                description="Ajukan berkas dalam beberapa langkah dan pantau prosesnya."
              >
                <CardArrow href="#alur" label="Lihat alur pengurusan berkas" />
              </CardHeader>
              <SubmissionPreview />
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
                  className="pointer-events-none absolute left-1/2 top-0 w-[min(92%,330px)] max-w-none -translate-x-1/2 select-none"
                />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CardHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="relative z-10 p-7 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h3 className="mt-3 text-xl font-medium leading-snug text-ink text-balance">{title}</h3>
        </div>
        {children}
      </div>
      {description && <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>}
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
