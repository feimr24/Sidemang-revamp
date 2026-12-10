import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = { title: 'Lengkapi data Anda | SIDEMANG' }

export default function RegisterProfilePage() {
  return <AccountPage mode="registerProfile" />
}
