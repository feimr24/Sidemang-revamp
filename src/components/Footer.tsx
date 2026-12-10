import type { ReactNode } from 'react'
import logo from '@/assets/logo-sidemang.png'
import { CONTACT, LINKS } from '@/lib/content'
import { CopyrightYear } from './CopyrightYear'
import { StoreBadges } from './StoreBadges'
import { CONTAINER, cx } from './ui'

const linkClass = 'text-sm text-muted transition-colors duration-200 hover:text-ink'

function FooterGroup({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className={cx(CONTAINER, 'py-16 sm:py-20')}>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,1fr)_auto] lg:gap-14">
          <div>
            <a href="#top" className="inline-block rounded-md" aria-label="SIDEMANG, kembali ke atas">
              <img src={logo.src} alt="SIDEMANG" width={184} height={40} className="h-10 w-auto" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Sistem Informasi Administrasi Online Masyarakat Palembang. Urusan administrasi pemerintahan Kota Palembang
              di satu aplikasi.
            </p>
          </div>

          <div className="space-y-8">
            <FooterGroup title="Butuh bantuan seputar SIDEMANG?">
              <p className="text-sm text-muted">
                Call Center / WA –{' '}
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-deep underline-offset-4 hover:underline"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </FooterGroup>
            <FooterGroup title="Alamat">
              <address className="max-w-xs text-sm not-italic leading-relaxed text-muted">{CONTACT.address}</address>
            </FooterGroup>
          </div>

          <FooterGroup title="Servis terkait">
            <ul className="space-y-2.5">
              <li>
                <a href="#layanan" className={linkClass}>
                  SIDEMANG – Kelurahan &amp; Kecamatan
                </a>
              </li>
              <li>
                <a href={LINKS.palembang} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Website Kota Palembang
                </a>
              </li>
            </ul>
          </FooterGroup>

          <FooterGroup title="Temukan kami di">
            <StoreBadges size="sm" className="lg:flex-col" />
          </FooterGroup>
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <p className="text-sm text-muted">
            Copyright © <CopyrightYear buildYear={new Date().getFullYear()} />. Sistem Informasi Administrasi Online Masyarakat Palembang (SIDEMANG)
          </p>
        </div>
      </div>

      <div aria-hidden className="footer-wordmark">
        <span>SIDEMANG</span>
      </div>
    </footer>
  )
}
