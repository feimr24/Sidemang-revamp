'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LINKS, STEPS } from '@/lib/content'
import { ButtonLink, CONTAINER, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'

function getScrollPosition(track: HTMLElement, stage: HTMLElement) {
  if (!track.hasAttribute('data-scroll-linked')) return

  return {
    offset: Number.parseFloat(getComputedStyle(stage).top) - track.getBoundingClientRect().top,
    distance: track.offsetHeight - stage.offsetHeight,
  }
}

export function Steps() {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const content = contentRef.current
    if (!track || !stage || !content) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0

    const update = () => {
      frame = 0
      const position = getScrollPosition(track, stage)
      if (!position || position.distance <= 0) return

      const step = Math.floor(position.offset * STEPS.length / position.distance)
      setActive(Math.max(0, Math.min(step, STEPS.length - 1)))
    }

    const onScroll = () => {
      if (!frame && track.hasAttribute('data-scroll-linked')) frame = window.requestAnimationFrame(update)
    }

    const measure = () => {
      const offset = Number.parseFloat(getComputedStyle(track).getPropertyValue('--steps-nav-offset'))
      track.toggleAttribute('data-scroll-linked', motion.matches && content.offsetHeight <= window.innerHeight - offset)
      onScroll()
    }

    const contentSize = new ResizeObserver(measure)
    contentSize.observe(content)
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)

    return () => {
      contentSize.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', measure)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const selectStep = (index: number) => {
    if (index === active) return

    setActive(index)
    const track = trackRef.current
    const stage = stageRef.current
    const position = track && stage && getScrollPosition(track, stage)
    if (position) {
      // Move into the selected interval so that the next scroll continues from it.
      const target = (index + 0.25) * position.distance / STEPS.length
      window.scrollTo({ top: window.scrollY + target - position.offset, behavior: 'instant' })
    }
  }

  return (
    <section id="alur" aria-labelledby="alur-title" className="scroll-mt-16 bg-surface py-24 sm:py-32">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeading id="alur-title" title="Alur mudah tanpa ribet" subtitle="dari daftar hingga berkas selesai." />
        </Reveal>

        <div
          ref={trackRef}
          className="steps-scroll-track mt-10 sm:mt-14"
          style={{ '--steps-count': STEPS.length } as CSSProperties}
        >
          <div ref={stageRef} className="steps-scroll-stage">
            <div ref={contentRef} className="grid items-center gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
              {/* No frame: the renders sit directly on the section. The lime half-disc baked into each
                  render is completed upward by a fading orb, and the cropped bottom edge fades out. */}
              <div className="steps-art relative mx-auto aspect-[1200/943] w-full [mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)]">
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
                          onClick={() => selectStep(index)}
                          aria-current={isActive ? 'step' : undefined}
                          className={cx(
                            'grid min-h-10 w-full grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-2 rounded-xl px-3 py-2 text-left transition-[background-color,box-shadow] duration-200 ease-out lg:grid-cols-[2.25rem_minmax(0,1fr)] lg:gap-x-3 lg:rounded-2xl lg:px-5 lg:py-3',
                            isActive
                              ? 'bg-white shadow-[0_0_0_1px_var(--color-line),0_16px_36px_-24px_rgb(23_25_29/0.3)]'
                              : 'hover:bg-white/70',
                          )}
                        >
                          <span
                            className={cx(
                              'font-display text-sm tabular-nums transition-colors duration-200 lg:text-lg',
                              isActive ? 'text-brand' : 'text-faint',
                            )}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <span
                              className={cx(
                                'block text-sm font-medium leading-snug transition-colors duration-200 lg:text-lg',
                                isActive ? 'text-ink' : 'text-ink-2/80',
                              )}
                            >
                              {step.title}
                            </span>
                            <span className="mt-1 hidden text-sm leading-relaxed text-muted lg:block">{step.description}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ol>

                <div className="mt-3 grid px-3 text-sm leading-relaxed text-muted lg:hidden">
                  {STEPS.map(({ title, description }, index) => (
                    <p key={title} className={cx('col-start-1 row-start-1', index !== active && 'invisible')}>
                      {description}
                    </p>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 px-3 lg:mt-6 lg:px-2">
                  <ButtonLink href={LINKS.register} size="sm" withArrow>
                    Buat Akun Sekarang
                  </ButtonLink>
                  <span className="text-sm text-muted">Tanpa biaya pembuatan berkas.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
