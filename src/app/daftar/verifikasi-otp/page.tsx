import type { Metadata } from 'next'
import { AccountPage } from '@/components/AccountPage'

export const metadata: Metadata = { title: 'Verifikasi kode OTP | SIDEMANG' }

export default function RegisterOtpPage() {
  return <AccountPage mode="registerOtp" />
}
