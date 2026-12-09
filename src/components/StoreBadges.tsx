import badgeGooglePlay from '@/assets/badge-google-play.png'
import badgeAppStore from '@/assets/badge-app-store.png'
import { LINKS } from '@/lib/content'
import { cx } from './ui'

const STORES = [
  { href: LINKS.playStore, src: badgeGooglePlay.src, label: 'Unduh SIDEMANG di Google Play' },
  { href: LINKS.appStore, src: badgeAppStore.src, label: 'Unduh SIDEMANG di App Store' },
]

export function StoreBadges({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <ul className={cx('flex flex-wrap gap-2.5', className)}>
      {STORES.map((store) => (
        <li key={store.href}>
          <a
            href={store.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={store.label}
            className="block rounded-[10px] transition-[scale,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.97]"
          >
            <img
              src={store.src}
              alt=""
              width={size === 'sm' ? 135 : 149}
              height={size === 'sm' ? 40 : 44}
              loading="lazy"
              className={cx('w-auto', size === 'sm' ? 'h-10' : 'h-11')}
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
