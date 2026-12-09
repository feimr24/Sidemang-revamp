'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '@/assets/logo-sidemang.png'
import { LINKS, NAV_LINKS } from '@/lib/content'
import { ButtonLink, CONTAINER, cx } from './ui'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cx(
          'relative z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out',
          open
            ? 'border-line bg-white'
            : scrolled
              ? 'border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent bg-white/0',
        )}
      >
        <nav aria-label="Navigasi utama" className={cx(CONTAINER, 'flex h-16 items-center justify-between gap-6 lg:h-[72px]')}>
          <a href="#top" onClick={close} className="shrink-0 rounded-md" aria-label="SIDEMANG, kembali ke atas">
            <img src={logo.src} alt="SIDEMANG" width={166} height={36} className="h-8 w-auto lg:h-9" />
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[14.5px] text-ink-2 transition-colors duration-200 hover:bg-ink/[0.045] hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <ButtonLink href={LINKS.login} variant="secondary" size="sm">
                Login
              </ButtonLink>
              <ButtonLink href={LINKS.register} size="sm">
                Daftar Akun
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              className="-mr-2 grid size-10 place-items-center rounded-full text-ink transition-[scale,background-color] duration-150 ease-out hover:bg-ink/5 active:scale-[0.94] lg:hidden"
            >
              {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      <div
        id="menu-mobile"
        inert={!open}
        className={cx(
          'absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_24px_48px_-28px_rgb(23_25_29/0.35)] transition-[opacity,translate] duration-200 ease-out lg:hidden',
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <div className={cx(CONTAINER, 'pb-6 pt-2')}>
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a href={link.href} onClick={close} className="block py-4 text-[17px] font-medium text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:hidden">
            <ButtonLink href={LINKS.login} variant="secondary">
              Login
            </ButtonLink>
            <ButtonLink href={LINKS.register}>Daftar Akun</ButtonLink>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        onClick={close}
        className={cx(
          'fixed inset-0 -z-10 bg-ink/20 transition-opacity duration-200 ease-out lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
    </header>
  )
}
