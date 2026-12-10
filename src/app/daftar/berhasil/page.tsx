import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = { title: 'Akun berhasil dibuat | SIDEMANG' }

export default function RegistrationSuccessPage() {
  return <AccountPage mode="registerSuccess" />
}
