import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = {
  title: 'Masuk ke SIDEMANG',
  description: 'Masuk ke akun SIDEMANG untuk mengajukan dan memantau berkas.',
}

export default function LoginPage() {
  return <AccountPage mode="login" />
}
