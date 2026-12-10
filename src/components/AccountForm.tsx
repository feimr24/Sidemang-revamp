import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { LINKS } from '@/lib/content'
import { AccountPassword } from './AccountPassword'

type Field = {
  name: string
  label: string
  autoComplete: string
  type?: 'email' | 'password' | 'tel'
  placeholder?: string
  minLength?: number
  pattern?: string
  hint?: string
  exampleValue?: string
  fullWidth?: boolean
}

type Form = {
  action: string
  fields: Field[]
  nextHref?: string
}

const newPassword = { type: 'password', autoComplete: 'new-password', minLength: 8 } as const

const forms = {
  login: {
    action: 'Masuk',
    fields: [
      { name: 'username', label: 'Username atau nomor WhatsApp', autoComplete: 'username' },
      { name: 'password', label: 'Kata sandi', type: 'password', autoComplete: 'current-password' },
    ],
  },
  register: {
    action: 'Kirim OTP',
    nextHref: LINKS.registerOtp,
    fields: [
      { name: 'phoneNumber', label: 'Nomor WhatsApp', type: 'tel', autoComplete: 'tel', placeholder: 'Contoh: 081234567890' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'Contoh: nama@example.com' },
    ],
  },
  registerOtp: {
    action: 'Verifikasi kode OTP',
    nextHref: LINKS.registerProfile,
    fields: [],
  },
  registerProfile: {
    action: 'Buat akun',
    nextHref: LINKS.registerSuccess,
    fields: [
      { name: 'fullName', label: 'Nama lengkap sesuai KTP', autoComplete: 'name', fullWidth: true },
      {
        name: 'username',
        label: 'Username',
        autoComplete: 'username',
        pattern: '[a-z0-9]+',
        hint: 'Gunakan huruf kecil dan angka, tanpa spasi atau simbol.',
        fullWidth: true,
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        autoComplete: 'email',
        exampleValue: 'nama@example.com',
        hint: 'Untuk notifikasi dan pemulihan akun.',
        fullWidth: true,
      },
      { name: 'password', label: 'Kata sandi', ...newPassword },
      { name: 'confirmPassword', label: 'Konfirmasi kata sandi', ...newPassword },
    ],
  },
  recover: {
    action: 'Kirim petunjuk pemulihan',
    fields: [{ name: 'emailOrPhone', label: 'Email atau nomor WhatsApp', autoComplete: 'username' }],
  },
} satisfies Record<string, Form>

function OtpField() {
  return (
    <div className="account-field">
      <label htmlFor="otp">Kode OTP</label>
      <div className="account-otp">
        <div className="account-otp-slots" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
        </div>
        <input
          id="otp"
          name="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          aria-describedby="otp-time"
          required
        />
      </div>
    </div>
  )
}

export function AccountForm({ mode }: { mode: keyof typeof forms }) {
  const { action, fields, nextHref }: Form = forms[mode]

  return (
    <form method="post" className="account-form">
      {mode === 'registerOtp' ? (
        <>
          <p id="otp-time" className="account-note account-otp-time">Contoh sisa waktu OTP <time dateTime="PT4M54S">04:54</time></p>
          <OtpField />
        </>
      ) : (
        <div className={mode === 'registerProfile' ? 'account-fields account-fields-paired' : 'account-fields'}>
          {fields.map((field) => (
            <div className={field.fullWidth ? 'account-field account-field-wide' : 'account-field'} key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              {mode === 'registerProfile' && field.type === 'password' ? (
                <AccountPassword name={field.name} label={field.label} minLength={field.minLength} />
              ) : <input
                id={field.name}
                name={field.name}
                type={field.type ?? 'text'}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                minLength={field.minLength}
                pattern={field.pattern}
                aria-describedby={field.hint ? `${field.name}-hint` : undefined}
                defaultValue={field.exampleValue}
                readOnly={field.exampleValue !== undefined}
                required={field.exampleValue === undefined}
              />}
              {field.hint && <p id={`${field.name}-hint`} className="account-hint">{field.hint}</p>}
            </div>
          ))}
        </div>
      )}

      {mode === 'register' && (
        <p className="account-note">Kode OTP dikirim ke WhatsApp. Jika pengiriman gagal, kode dikirim ke email.</p>
      )}
      {mode === 'registerProfile' && (
        <p className="account-note">Setelah mendaftar, Anda dapat masuk dengan username atau nomor WhatsApp yang terdaftar.</p>
      )}
      {mode === 'login' && (
        <Link href={LINKS.recover} className="account-form-recover">Lupa akun atau kata sandi?</Link>
      )}

      {nextHref ? (
        <>
          {/* Block implicit submission while the navigation link stands in for the original submit handler. */}
          <button type="submit" hidden disabled />
          <Link href={nextHref} className="account-submit">
            {action}
            <ArrowRight aria-hidden />
          </Link>
        </>
      ) : (
        <button type="submit" className="account-submit" disabled>
          {action}
          <ArrowRight aria-hidden />
        </button>
      )}

      {mode === 'register' && (
        <p className="account-hint">
          Dengan mendaftar, Anda menyetujui <a href={LINKS.privacy}>Kebijakan Privasi SIDEMANG</a>.
        </p>
      )}
      {mode === 'registerOtp' && (
        <div className="account-otp-actions">
          <p>Tidak menerima kode? <button type="button" disabled>Kirim ulang OTP</button></p>
          <Link href={LINKS.register}><ArrowLeft aria-hidden /> Ubah nomor WhatsApp</Link>
        </div>
      )}
    </form>
  )
}
