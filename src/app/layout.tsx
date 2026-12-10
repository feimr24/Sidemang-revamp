import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

const title = 'Sidemang Revamp'
const description =
  'A citizen-focused Sidemang landing page helps Palembang residents access municipal services and find information about their districts and neighborhoods.'

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: '/favicon.png?v=sidemang-revamp', type: 'image/png' } },
  openGraph: { title, description },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Merriweather:opsz,wght@18..144,300..700&display=swap" />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
