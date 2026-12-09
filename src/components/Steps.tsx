'use client'

import { useEffect, useState } from 'react'
import { LINKS, STEPS } from '@/lib/content'
import { useInView } from '@/lib/useInView'
import { ButtonLink, CONTAINER, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'

export function Steps() {
  const [active, setActive] = useState(0)
  const [pageHidden, setPageHidden] = useState(false)
  // Only run the auto-advance timer while the stage is near the middle of the viewport.
  const [stageRef, stageInView] = useInView<HTMLDivElement>({ rootMargin: '-25% 0px -25% 0px' })

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const advance = () => setActive((index) => (index + 1) % STEPS.length)
  const paused = !stageInView || pageHidden

  return (
    <section id="alur" aria-labelledby="alur-title" className="scroll-mt-16 bg-surface py-24 sm:py-32">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeading id="alur-title" title="Alur mudah tanpa ribet" subtitle="dari daftar hingga berkas selesai." />
        </Reveal>

        <Reveal delay={80} className="mt-14 sm:mt-20">
          <div
            ref={stageRef}
            data-paused={paused}
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16"
          >
            {/* No frame: the renders sit directly on the section. The lime half-disc baked into each
                render is completed upward by a fading orb, and the cropped bottom edge fades out. */}
            <div className="relative aspect-[1200/943] [mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)]">
              <div
                aria-hidden
                className="absolute left-[0.67%] top-[-16.07%] aspect-square w-[98.25%] rounded-full bg-[linear-gradient(to_top,transparent_0%,transparent_49.3%,var(--color-lime)_49.3%,rgb(233_255_63/0.45)_64%,rgb(233_255_63/0)_84%)]"
              />
              {STEPS.map((step, index) => (
                <img
                  key={step.title}
                  src={step.image}
                  alt={index === active ? step.alt : ''}
                  aria-hidden={index !== active}
                  data-active={index === active}
                  width={1200}
                  height={943}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="step-image absolute inset-0 size-full select-none object-contain object-bottom"
                />
              ))}
            </div>

            <div>
              <ol className="flex flex-col gap-1.5">
                {STEPS.map((step, index) => {
                  const isActive = index === active
                  return (
                    <li key={step.title}>
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-current={isActive ? 'step' : undefined}
                        className={cx(
                          'relative grid w-full grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 overflow-hidden rounded-2xl px-4 py-4 text-left transition-[background-color,box-shadow] duration-300 ease-out sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:px-6 sm:py-5',
                          isActive
                            ? 'bg-white shadow-[0_0_0_1px_var(--color-line),0_16px_36px_-24px_rgb(23_25_29/0.3)]'
                            : 'hover:bg-white/70',
                        )}
                      >
                        <span
                          className={cx(
                            'pt-0.5 font-display text-lg tabular-nums transition-colors duration-300',
                            isActive ? 'text-brand' : 'text-faint',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <span
                            className={cx(
                              'block text-lg font-medium leading-snug transition-colors duration-300 sm:text-xl',
                              isActive ? 'text-ink' : 'text-ink-2/80',
                            )}
                          >
                            {step.title}
                          </span>
                          <span className="mt-1 block text-[15px] leading-relaxed text-muted">{step.description}</span>
                        </span>
                        {/* Keep the bars mounted so selecting a step preserves the current cycle. */}
                        <span
                          aria-hidden
                          className={cx(
                            'absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full bg-brand-100',
                            !isActive && 'invisible',
                          )}
                        >
                          <span
                            className="step-progress block size-full bg-brand"
                            onAnimationIteration={index === 0 ? advance : undefined}
                          />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:px-2">
                <ButtonLink href={LINKS.register} withArrow>
                  Buat Akun Sekarang
                </ButtonLink>
                <span className="text-sm text-muted">Tanpa biaya pembuatan berkas.</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
