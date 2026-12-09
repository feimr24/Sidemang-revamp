import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { useInView } from '@/lib/useInView'

export const CONTAINER = 'mx-auto w-full max-w-[1264px] px-5 sm:px-8'

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'ghost-inverse'
type ButtonSize = 'sm' | 'md' | 'lg'

const buttonBase =
  'group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium [-webkit-tap-highlight-color:transparent] transition-[scale,background-color,color,box-shadow] duration-150 ease-out active:scale-[0.97]'

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_24px_-12px_rgb(37_107_242/0.7)] hover:bg-brand-hover',
  secondary: 'bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-surface',
  inverse: 'bg-white text-brand-deep hover:bg-brand-50',
  'ghost-inverse': 'text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.45)] hover:bg-white/10',
}

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  withArrow?: boolean
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cx(buttonBase, buttonVariants[variant], buttonSizes[size], className)} {...props}>
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        />
      )}
    </a>
  )
}

type SectionHeadingProps = {
  title: ReactNode
  subtitle?: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  id?: string
  className?: string
}

/** Pluang-style two-line serif heading: strong first line, muted second line. */
export function SectionHeading({ title, subtitle, description, align = 'center', id, className }: SectionHeadingProps) {
  return (
    <div className={cx(align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-xl', className)}>
      <h2
        id={id}
        className="font-display text-[30px] font-normal leading-[1.2] tracking-[-0.02em] text-ink text-balance sm:text-[38px] lg:text-[42px]"
      >
        {title}
        {subtitle && (
          <>
            <br />
            <span className="text-faint">{subtitle}</span>
          </>
        )}
      </h2>
      {description && (
        <p
          className={cx(
            'mt-5 text-base leading-relaxed text-muted text-pretty sm:text-[17px]',
            align === 'center' && 'mx-auto max-w-xl',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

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

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('text-[11px] font-medium uppercase tracking-[0.16em] text-muted', className)}>{children}</p>
  )
}
