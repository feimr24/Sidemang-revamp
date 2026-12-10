import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = {
  title: 'Daftar akun SIDEMANG',
  description: 'Buat akun SIDEMANG untuk mengurus surat kelurahan dan kecamatan secara online.',
}

export default function RegisterPage() {
  return <AccountPage mode="register" />
}
