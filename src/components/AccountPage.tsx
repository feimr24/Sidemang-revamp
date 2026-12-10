import { ArrowLeft, ArrowRight, Check, Files, ScanSearch, Send, Sparkle, UserRound } from 'lucide-react'
import Link from 'next/link'
import logo from '@/assets/logo-sidemang.png'
import accountMockup from '@/assets/account-mockup.webp'
import recoveryMockup from '@/assets/step-cari-berkas.webp'
import { LINKS } from '@/lib/content'
import { SUPPORTERS } from '@/lib/supporters'
import { AccountForm } from './AccountForm'
import './account.css'

const accountCopy = {
  login: {
    heading: 'Masuk ke',
    description: 'Ajukan berkas baru atau lanjutkan memantau pengajuan Anda.',
    question: 'Belum punya akun?',
    alternateLabel: 'Daftar akun',
    alternateHref: LINKS.register,
  },
  register: {
    heading: 'Daftar akun',
    description: 'Masukkan nomor WhatsApp dan email aktif untuk menerima kode verifikasi.',
    question: 'Sudah punya akun?',
    alternateLabel: 'Masuk',
    alternateHref: LINKS.login,
  },
  recover: {
    heading: 'Pulihkan akun',
    description: 'Gunakan email atau nomor WhatsApp yang sudah terdaftar untuk mengatur ulang kata sandi.',
    question: 'Sudah ingat kata sandi?',
    alternateLabel: 'Kembali masuk',
    alternateHref: LINKS.login,
  },
} as const

const registrationSteps = [
  { label: 'Kontak', title: 'Verifikasi nomor WhatsApp' },
  { label: 'Kode OTP', title: 'Masukkan kode OTP' },
  { label: 'Data diri', title: 'Lengkapi data diri' },
] as const

const registrationPages = {
  registerOtp: {
    heading: 'Verifikasi kode OTP',
    description: 'Masukkan enam digit kode yang dikirim ke WhatsApp atau email Anda.',
  },
  registerProfile: {
    heading: 'Lengkapi data Anda',
    description: 'Lengkapi data diri untuk menyelesaikan pendaftaran.',
  },
  registerSuccess: {
    heading: 'Akun berhasil dibuat',
    description: 'Anda kini bisa masuk ke SIDEMANG dengan username atau nomor WhatsApp yang terdaftar.',
  },
} as const

const benefits = [
  { icon: Files, label: 'Pilih layanan' },
  { icon: Send, label: 'Ajukan berkas' },
  { icon: ScanSearch, label: 'Pantau status' },
]

function RegistrationProgress({ current }: { current: 0 | 1 | 2 }) {
  return (
    <div className="account-steps">
      <ol aria-label="Tahapan pendaftaran">
        {registrationSteps.map(({ label }, index) => (
          <li
            key={label}
            aria-current={index === current ? 'step' : undefined}
            className={index < current ? 'account-step-done' : undefined}
          >
            <span aria-hidden="true">{index < current ? <Check /> : index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <p>Langkah {current + 1} dari 3 · {registrationSteps[current].title}</p>
    </div>
  )
}

export function AccountPage({ mode }: { mode: keyof typeof accountCopy | keyof typeof registrationPages }) {
  const primaryCopy = mode === 'login' || mode === 'register' || mode === 'recover' ? accountCopy[mode] : undefined
  const copy = mode === 'login' || mode === 'register' || mode === 'recover' ? accountCopy[mode] : registrationPages[mode]
  const currentStep = mode === 'register' ? 0 : mode === 'registerOtp' ? 1 : mode === 'registerProfile' ? 2 : undefined
  const success = mode === 'registerSuccess'
  const phonePreview = mode === 'recover' ? recoveryMockup : accountMockup

  return (
    <main className="account-shell">
      <div className="account-card">
        <section aria-labelledby="account-title" className="account-panel">
          <Link href="/" className="account-back">
            <ArrowLeft aria-hidden />
            Beranda
          </Link>

          <div className="account-content">
            <img src={logo.src} alt="SIDEMANG" width={147} height={32} className="account-logo" />
            {success && (
              <div className="account-success-art" aria-hidden="true">
                <div className="account-success-profile">
                  <span className="account-success-avatar"><UserRound /></span>
                  <span className="account-success-lines"><span /><span /></span>
                </div>
                <span className="account-success-badge"><Check strokeWidth={3} /></span>
                <Sparkle className="account-success-sparkle" />
              </div>
            )}
            <h1 id="account-title">{copy.heading}{primaryCopy && <> <span>SIDEMANG</span></>}</h1>
            <p className="account-description">{copy.description}</p>
            {currentStep !== undefined && <RegistrationProgress current={currentStep} />}
            {mode === 'registerOtp' && <p className="account-example">Contoh tujuan · +62 812 ···· 7890 / nama@example.com</p>}
            {mode === 'registerSuccess' ? (
              <Link href={LINKS.login} className="account-submit account-success-action">
                Kembali masuk
                <ArrowRight aria-hidden />
              </Link>
            ) : (
              <AccountForm mode={mode} />
            )}
            {primaryCopy && (
              <p className="account-switch">
                {primaryCopy.question}{' '}
                <Link href={primaryCopy.alternateHref}>{primaryCopy.alternateLabel}</Link>
              </p>
            )}
          </div>

          <a href={LINKS.whatsapp} className="account-help">Bantuan SIDEMANG</a>
        </section>

        <aside aria-labelledby="account-services" className="account-showcase">
          <h2 id="account-services">Urus surat kelurahan dan kecamatan secara online.</h2>
          <img
            src={phonePreview.src}
            alt={mode === 'recover'
              ? 'Tampilan pilihan layanan dan detail Surat Keterangan Domisili di aplikasi SIDEMANG'
              : 'Beranda aplikasi SIDEMANG dan daftar berkas yang sudah selesai'}
            width={phonePreview.width}
            height={phonePreview.height}
            className={mode === 'recover' ? 'account-phones' : 'account-phones account-phones-stacked'}
            draggable={false}
          />
          <div className="account-showcase-footer">
            <ul className="account-benefits">
              {benefits.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
            <ul className="account-supporters" aria-label="Didukung oleh">
              {SUPPORTERS.map(({ src, alt, width }) => (
                <li key={alt}><img src={src} alt={alt} width={width} height={40} /></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  )
}
