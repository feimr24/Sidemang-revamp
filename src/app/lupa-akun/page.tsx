import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = {
  title: 'Pulihkan akun SIDEMANG',
  description: 'Atur ulang kata sandi akun SIDEMANG dengan email atau nomor WhatsApp yang terdaftar.',
}

export default function RecoveryPage() {
  return <AccountPage mode="recover" />
}
