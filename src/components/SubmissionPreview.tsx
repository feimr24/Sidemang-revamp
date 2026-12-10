'use client'

import { Check, Clock3, FileText } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useInView } from '@/lib/useInView'
import { cx } from './ui'

const stages = ['Berkas dibuat', 'Berkas diproses', 'Berkas selesai'] as const
const finalStage = stages.length - 1
const stageDuration = 1500
const completionDelay = 3000
const motionPreference = '(prefers-reduced-motion: reduce)'
const railScale = ['after:scale-y-0', 'after:scale-y-50', 'after:scale-y-100']
const iconTransition = 'col-start-1 row-start-1 motion-safe:transition-[opacity,scale] motion-safe:duration-300 motion-safe:ease-in-out'

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(motionPreference)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

export function SubmissionPreview() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.6 })
  const reduceMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionPreference).matches,
    () => true,
  )
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (!inView || reduceMotion) return

    const finished = stage === finalStage
    const timer = window.setTimeout(() => setStage(finished ? 0 : stage + 1), finished ? completionDelay : stageDuration)
    return () => window.clearTimeout(timer)
  }, [inView, reduceMotion, stage])

  const visibleStage = reduceMotion ? finalStage : stage
  const complete = visibleStage === finalStage

  return (
    <div className="bg-dots mt-auto px-5 py-8 sm:px-7 sm:py-10">
      <figure
        ref={ref}
        className={cx(
          'mx-auto max-w-sm rounded-3xl bg-white p-4 ring-1 transition-[box-shadow] duration-500 motion-reduce:transition-none sm:p-5',
          complete
            ? 'shadow-[0_18px_35px_-20px_rgb(15_133_0/0.34)] ring-mint'
            : 'shadow-[0_18px_35px_-22px_rgb(37_107_242/0.55)] ring-brand-200',
        )}
      >
        <figcaption className="flex items-center gap-2 border-b border-line pb-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-deep">
            <FileText aria-hidden className="size-[18px]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-muted">Contoh pengajuan</span>
            <span className="mt-0.5 block text-sm leading-snug font-semibold text-ink">Surat Keterangan Domisili</span>
          </span>
        </figcaption>

        <div className="mt-3 grid">
          <ol
            aria-hidden={complete}
            className={cx(
              'relative col-start-1 row-start-1 grid gap-1 self-center text-sm motion-safe:transition-opacity motion-safe:duration-250 before:absolute before:inset-y-[22px] before:left-[23px] before:w-px before:bg-brand-200 after:absolute after:inset-y-[22px] after:left-[23px] after:w-px after:origin-top after:bg-brand motion-safe:after:transition-[scale] motion-safe:after:duration-500 motion-safe:after:ease-out',
              railScale[visibleStage],
              complete ? 'opacity-0 motion-safe:delay-300' : 'opacity-100',
            )}
          >
            {stages.map((label, index) => {
              const done = index < visibleStage || complete
              const active = index === visibleStage
              const working = active && !done
              const playing = working && inView

              return (
                <li
                  key={label}
                  className={cx(
                    'relative isolate z-10 flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 motion-safe:transition-colors motion-safe:duration-300 motion-safe:ease-in-out',
                    active ? 'text-ink' : done ? 'text-ink-2' : 'text-muted',
                    active && (complete ? 'bg-success-50' : 'bg-brand-50'),
                  )}
                >
                  <span
                    aria-hidden
                    className={cx(
                      'pointer-events-none absolute inset-0 -z-10 rounded-xl bg-brand-100 motion-safe:transition-opacity motion-safe:duration-300',
                      playing ? 'submission-progress opacity-100' : 'opacity-0',
                    )}
                    style={{ animationDuration: `${stageDuration}ms` }}
                  />
                  <span
                    aria-hidden
                    className={cx(
                      'relative grid size-8 shrink-0 place-items-center rounded-full motion-safe:transition-colors motion-safe:duration-300 motion-safe:ease-in-out',
                      done && (active ? 'bg-success text-white' : 'bg-brand-100 text-brand-deep'),
                      working && 'bg-lime text-ink',
                    )}
                  >
                    <Check className={cx(iconTransition, 'size-4', done ? 'scale-100 opacity-100' : 'scale-50 opacity-0')} />
                    <span className={cx(iconTransition, working ? 'scale-100 opacity-100' : 'scale-50 opacity-0')}>
                      <Clock3 className={cx('size-4', inView && 'motion-safe:animate-[spin_1.6s_linear_infinite]')} />
                    </span>
                    <span
                      className={cx(
                        iconTransition,
                        'size-2.5 rounded-full border-2 border-brand-200 bg-white',
                        done || working ? 'scale-50 opacity-0' : 'scale-100 opacity-100',
                      )}
                    />
                    {complete && active && !reduceMotion && (
                      <span className="submission-finish absolute inset-0 rounded-full border border-success" />
                    )}
                  </span>
                  {label}
                </li>
              )
            })}
          </ol>
          <div
            aria-hidden={!complete}
            className={cx(
              'col-start-1 row-start-1 flex flex-col items-center justify-center rounded-2xl bg-success-50 px-3 py-2.5 text-center motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-out',
              complete ? 'translate-y-0 opacity-100 motion-safe:delay-300' : 'translate-y-1 opacity-0',
            )}
          >
            <div aria-hidden className="relative mx-auto h-14 w-20">
              <span
                className={cx(
                  'absolute left-1/2 top-0 grid h-[42px] w-[34px] -translate-x-1/2 place-items-center rounded-md border border-brand-200 bg-white text-brand-deep shadow-sm',
                  complete && !reduceMotion && 'submission-document',
                )}
              >
                <FileText className="size-5" />
              </span>
              <span className="absolute inset-x-2 bottom-1 h-4 rounded-b-xl rounded-t-md bg-mint shadow-sm" />
              <span className="absolute inset-x-8 bottom-2.5 h-0.5 rounded-full bg-success/25" />
              <span
                className={cx(
                  'absolute right-0 top-1 grid size-6 place-items-center rounded-full bg-success text-white ring-2 ring-success-50',
                  complete && !reduceMotion && 'submission-ready-check',
                )}
              >
                <Check className="size-3.5" />
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-ink">Siap diambil</p>
            <p className="mt-1 max-w-[27ch] text-xs leading-snug text-muted">
              Ambil di kantor kelurahan atau kecamatan tujuan.
            </p>
          </div>
        </div>
      </figure>
    </div>
  )
}
