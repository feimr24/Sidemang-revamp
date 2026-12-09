'use client'

import { useId, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, FileSearch, Search, X } from 'lucide-react'
import iconDocument from '@/assets/icon-document.png'
import { LINKS, SITE_URL, SURAT_KECAMATAN, SURAT_KELURAHAN, type Surat } from '@/lib/content'
import { CONTAINER, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'

type Office = 'kelurahan' | 'kecamatan'

const OFFICES: Array<{ id: Office; label: string; items: Surat[] }> = [
  { id: 'kelurahan', label: 'Kelurahan', items: SURAT_KELURAHAN },
  { id: 'kecamatan', label: 'Kecamatan', items: SURAT_KECAMATAN },
]

/** Divisible by 1, 2 and 3 so every responsive column count ends on a full row. */
const INITIAL_VISIBLE = 6

/** Desktop office options: 48px rows with a 4px gap, used to slide the selection pill. */
const OPTION_PITCH = 52

const normalize = (value: string) => value.toLocaleLowerCase('id-ID').replace(/\s+/g, ' ').trim()

export function Catalogue() {
  const [office, setOffice] = useState<Office>('kelurahan')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  const term = normalize(query)
  const isSearching = term.length > 0

  const results = Object.fromEntries(
    OFFICES.map(({ id, items }) => [
      id,
      isSearching ? items.filter((item) => normalize(`${item.name} ${item.note ?? ''}`).includes(term)) : items,
    ]),
  ) as Record<Office, Surat[]>

  const current = results[office]
  const currentLabel = OFFICES.find((item) => item.id === office)!.label
  const otherOffice = OFFICES.find((item) => item.id !== office)!
  const otherResults = results[otherOffice.id]
  const visible = isSearching || expanded ? current : current.slice(0, INITIAL_VISIBLE)
  const canToggle = !isSearching && current.length > INITIAL_VISIBLE

  const selectOffice = (next: Office) => {
    setOffice(next)
    setExpanded(false)
  }

  const toggleExpanded = () => {
    const collapsing = expanded
    setExpanded(!expanded)
    // Keep the list in view when it shrinks back from below the fold.
    if (collapsing) {
      const frame = frameRef.current
      if (frame && frame.getBoundingClientRect().top < 0) frame.scrollIntoView({ block: 'start' })
    }
  }

  return (
    <section id="layanan" aria-labelledby="layanan-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeading
            id="layanan-title"
            title="Surat keterangan yang tersedia"
            subtitle="di Kelurahan & Kecamatan."
            description="Pilih kantor tujuan, cari surat yang Anda butuhkan, lalu lihat detail persyaratannya sebelum mengajukan."
          />
        </Reveal>
      </div>

      <Reveal delay={80} className="mt-14 border-y border-line sm:mt-16">
        <div ref={frameRef} className="mx-auto max-w-[1264px] scroll-mt-20 sm:px-8">
          <div className="grid sm:border-x sm:border-line lg:grid-cols-[248px_minmax(0,1fr)]">
            {/* Desktop office list */}
            <div className="hidden border-r border-line lg:block">
              <div className="sticky top-24 p-6">
                <div role="group" aria-label="Kantor tujuan" className="relative flex flex-col gap-1">
                  {/* Selection pill slides between options instead of swapping instantly. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-12 rounded-xl bg-white shadow-[0_0_0_1px_var(--color-brand-100),0_8px_20px_-12px_rgb(37_107_242/0.45)] transition-transform duration-[260ms] ease-in-out"
                    style={{ transform: `translateY(${OFFICES.findIndex((item) => item.id === office) * OPTION_PITCH}px)` }}
                  >
                    <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand" />
                  </span>
                  {OFFICES.map((item) => {
                    const active = item.id === office
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        aria-controls={listId}
                        onClick={() => selectOffice(item.id)}
                        className={cx(
                          'relative flex h-12 items-center justify-between gap-3 rounded-xl px-4 text-left transition-[background-color,color] duration-200',
                          active ? 'text-ink' : 'text-muted hover:bg-ink/[0.035] hover:text-ink-2',
                        )}
                      >
                        <span className={cx('text-[16px]', active && 'font-medium')}>{item.label}</span>
                        <span
                          className={cx(
                            'min-w-8 rounded-full px-2 py-0.5 text-center text-xs tabular-nums transition-colors duration-200',
                            active ? 'bg-brand text-white' : 'bg-surface text-muted ring-1 ring-line',
                          )}
                        >
                          {results[item.id].length}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="min-w-0">
              {/* Mobile and tablet office switch */}
              <div className="border-b border-line px-5 py-4 sm:px-6 lg:hidden">
                <div role="group" aria-label="Kantor tujuan" className="grid grid-cols-2 gap-1 rounded-full bg-surface p-1 ring-1 ring-line">
                  {OFFICES.map((item) => {
                    const active = item.id === office
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        aria-controls={listId}
                        onClick={() => selectOffice(item.id)}
                        className={cx(
                          'inline-flex h-10 items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,color,box-shadow] duration-200 ease-out',
                          active ? 'bg-white text-ink shadow-[0_0_0_1px_var(--color-line),0_2px_6px_-2px_rgb(23_25_29/0.12)]' : 'text-muted',
                        )}
                      >
                        {item.label}
                        <span className={cx('text-xs tabular-nums', active ? 'text-brand-deep' : 'text-faint')}>
                          {results[item.id].length}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="relative border-b border-line transition-shadow duration-200 focus-within:shadow-[inset_0_-2px_0_var(--color-brand)]">
                <label htmlFor="cari-surat" className="sr-only">
                  Cari surat keterangan
                </label>
                <Search
                  aria-hidden
                  className="pointer-events-none absolute left-5 top-1/2 size-[18px] -translate-y-1/2 text-faint sm:left-7"
                />
                <input
                  id="cari-surat"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  placeholder="Cari surat, misalnya “domisili”"
                  className="h-16 w-full bg-transparent pl-12 pr-28 text-[15px] text-ink outline-none placeholder:text-faint sm:pl-14"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 sm:right-5">
                  {isSearching ? (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm text-muted transition-[background-color,color,scale] duration-150 ease-out hover:bg-surface hover:text-ink active:scale-[0.97]"
                    >
                      <X aria-hidden className="size-3.5" />
                      Hapus
                    </button>
                  ) : (
                    <span className="px-3 text-sm tabular-nums text-muted">{current.length} surat</span>
                  )}
                </div>
              </div>

              <p className="sr-only" aria-live="polite">
                {isSearching ? `${current.length} surat ${currentLabel.toLowerCase()} ditemukan` : ''}
              </p>

              <div id={listId} className="overflow-hidden">
                {visible.length > 0 ? (
                  <ul className="-mb-px -mr-px grid sm:grid-cols-2 xl:grid-cols-3">
                    {visible.map((surat) => (
                      <li key={surat.path} className="border-b border-r border-line">
                        <SuratCard surat={surat} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-6 py-16 text-center sm:py-20">
                    <FileSearch aria-hidden className="mx-auto size-8 text-faint" />
                    <p className="mt-4 font-medium text-ink">
                      Surat “{query.trim()}” tidak ditemukan di {currentLabel}
                    </p>
                    {otherResults.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => selectOffice(otherOffice.id)}
                        className="group mt-5 inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-50 px-4 text-sm font-medium text-brand-deep transition-[background-color,scale] duration-150 ease-out hover:bg-brand-100 active:scale-[0.97]"
                      >
                        Lihat {otherResults.length} hasil di {otherOffice.label}
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                        />
                      </button>
                    ) : (
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                        Coba kata kunci lain, atau{' '}
                        <a
                          href={LINKS.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-brand-deep underline-offset-4 hover:underline"
                        >
                          tanyakan ke Admin SIDEMANG
                        </a>
                        .
                      </p>
                    )}
                  </div>
                )}
              </div>

              {canToggle && (
                <div className="flex flex-col items-center justify-between gap-2 border-t border-line px-5 py-3 sm:flex-row sm:px-7">
                  <p className="text-sm tabular-nums text-muted">
                    Menampilkan {visible.length} dari {current.length} surat {currentLabel.toLowerCase()}
                  </p>
                  <button
                    type="button"
                    onClick={toggleExpanded}
                    aria-expanded={expanded}
                    aria-controls={listId}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-brand-deep transition-[background-color,scale] duration-150 ease-out hover:bg-brand-50 active:scale-[0.97]"
                  >
                    {expanded ? 'Tampilkan lebih sedikit' : `Lihat semua ${current.length} surat`}
                    <ChevronDown
                      aria-hidden
                      className={cx('size-4 transition-transform duration-200 ease-out', expanded && 'rotate-180')}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function SuratCard({ surat }: { surat: Surat }) {
  return (
    <a
      href={`${SITE_URL}${surat.path}`}
      className="group flex h-full items-center gap-4 px-5 py-5 transition-colors duration-200 hover:bg-brand-50/70 focus-visible:-outline-offset-2 sm:min-h-[188px] sm:flex-col sm:items-stretch sm:justify-between sm:gap-8 sm:p-7"
    >
      <span className="flex min-w-0 flex-1 items-center gap-4 sm:flex-none sm:flex-col sm:items-start">
        <img src={iconDocument.src} alt="" width={44} height={47} loading="lazy" className="size-11 shrink-0 object-contain" />
        <span className="min-w-0">
          <span className="block text-[15px] font-medium leading-snug text-ink sm:text-base">{surat.name}</span>
          {surat.note && (
            <span className="mt-1.5 inline-flex rounded-full bg-white px-2 py-0.5 text-xs text-muted ring-1 ring-line">
              {surat.note}
            </span>
          )}
        </span>
      </span>
      <span className="flex shrink-0 items-center justify-between">
        <span className="hidden text-sm font-medium text-brand-deep sm:inline">Lihat detail</span>
        <span
          aria-hidden
          className="grid size-9 place-items-center rounded-full bg-surface text-ink-2 ring-1 ring-line transition-[background-color,color,box-shadow] duration-200 group-hover:bg-brand group-hover:text-white group-hover:ring-brand"
        >
          <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  )
}
