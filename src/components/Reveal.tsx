'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '@/lib/useInView'
import { cx } from './ui'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger offset in ms. */
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const [ref, shown] = useInView<HTMLDivElement>({ once: true, rootMargin: '0px 0px -8% 0px' })

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={cx('reveal', className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
