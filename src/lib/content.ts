import type { StaticImageData } from 'next/image'
import stepBuatAkun from '@/assets/step-buat-akun.webp'
import stepCariBerkas from '@/assets/step-pilih-berkas.webp'
import stepBuatBerkas from '@/assets/step-buat-berkas.webp'
import stepDiproses from '@/assets/step-berkas-diproses.webp'
import stepSelesai from '@/assets/step-berkas-selesai.webp'

export const SITE_URL = 'https://sidemang.palembang.go.id'

export const LINKS = {
  login: '/masuk',
  register: '/daftar',
  registerOtp: '/daftar/verifikasi-otp',
  registerProfile: '/daftar/lengkapi-data',
  registerSuccess: '/daftar/berhasil',
  recover: '/lupa-akun',
  privacy: `${SITE_URL}/kebijakan-privasi`,
  whatsapp:
    'https://api.whatsapp.com/send/?phone=6285173052271&text=Halo+admin+Sidemang%2C+saya+mau+bertanya&type=phone_number&app_absent=0',
  playStore: 'https://play.google.com/store/apps/details?id=com.sidemangmobile&hl=id',
  appStore: 'https://apps.apple.com/id/app/sidemang/id1640007404',
  palembang: 'https://palembang.go.id/',
} as const

export const CONTACT = {
  phoneDisplay: '0851 7305 2271',
  address:
    'Ilir, Bukit Kecil, Jl. Nyoman Ratu No.1271, Sungai Pangeran, Palembang, Kota Palembang, Sumatera Selatan 30113',
} as const

export const NAV_LINKS = [
  { label: 'Surat Keterangan', href: '#layanan' },
  { label: 'Alur Pengajuan', href: '#alur' },
  { label: 'Aplikasi', href: '#aplikasi' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'FAQ', href: '#faq' },
] as const

export type Surat = {
  name: string
  path: string
  /** Disambiguates entries that share the same name. */
  note?: string
}

/** Mirrors `GET /api/subdistricts/list/permit-classification` on the live site. */
export const SURAT_KELURAHAN: Surat[] = [
  { name: 'Surat Keterangan Domisili', path: '/kelurahan/surat/domisili' },
  { name: 'Surat Keterangan Domisili Sementara', path: '/kelurahan/surat/domisili-sementara' },
  { name: 'Surat Keterangan Berobat', path: '/kelurahan/surat/berobat' },
  { name: 'Surat Keterangan Belum Memiliki Rumah', path: '/kelurahan/surat/belum-memiliki-rumah' },
  { name: 'Surat Keterangan Keluarga Kurang Mampu', path: '/kelurahan/surat/kurang-mampu' },
  { name: 'Surat Keterangan Belum Menikah', path: '/kelurahan/surat/belum-menikah' },
  { name: 'Surat Keterangan Janda', path: '/kelurahan/surat/janda' },
  { name: 'Surat Keterangan Duda', path: '/kelurahan/surat/duda' },
  { name: 'Surat Keterangan Domisili Sementara WNA', path: '/kelurahan/surat/wna' },
  { name: 'Surat Keterangan Kematian', path: '/kelurahan/surat/kematian' },
  { name: 'Surat Keterangan Beda Nama', path: '/kelurahan/surat/beda-nama' },
  { name: 'Surat Keterangan Pengurangan PBB', path: '/kelurahan/surat/pbb' },
  { name: 'Surat Keterangan Kematian Suami/Istri', path: '/kelurahan/surat/kematian-suami-istri' },
  { name: 'Formulir Pengantar Nikah', path: '/kelurahan/surat/nikah-muslim', note: 'Muslim' },
  { name: 'Formulir Pengantar Nikah', path: '/kelurahan/surat/nikah-nonmuslim', note: 'Non-Muslim' },
  { name: 'Surat Keterangan Umum', path: '/kelurahan/surat/umum' },
]

export const SURAT_KECAMATAN: Surat[] = [
  { name: 'Surat Izin Pemakaman dan Pengabuan', path: '/kecamatan/surat/izin-pemakaman' },
  { name: 'Surat Keterangan Umum', path: '/kecamatan/surat/izin-umum' },
  { name: 'Surat Dispensasi Nikah Kurang 10 Hari', path: '/kecamatan/surat/dispensasi-nikah' },
]

export type Step = {
  title: string
  description: string
  image: StaticImageData
  alt: string
}

/** Combines the "Mulai gunakan SIDEMANG" and "Alur mudah tanpa ribet" flows. */
export const STEPS: Step[] = [
  {
    title: 'Buat akun SIDEMANG',
    description: 'Daftar dengan nama lengkap sesuai KTP, lalu aktifkan akun melalui email aktivasi.',
    image: stepBuatAkun,
    alt: 'Langkah Lengkapi Data Anda pada pendaftaran akun SIDEMANG',
  },
  {
    title: 'Cari berkas yang ingin dibuat',
    description: 'Pilih Berkas Kelurahan atau Berkas Kecamatan, lalu temukan surat yang Anda butuhkan.',
    image: stepCariBerkas,
    alt: 'Halaman Berkas Kelurahan dengan pilihan kelurahan dan pencarian surat',
  },
  {
    title: 'Buat berkas gratis',
    description: 'Isi formulir dan unggah berkas persyaratan, seperti surat pengantar RT, dari aplikasi.',
    image: stepBuatBerkas,
    alt: 'Formulir Surat Keterangan Domisili dengan unggah berkas persyaratan',
  },
  {
    title: 'Berkas diproses',
    description: 'Pengajuan diteruskan ke operator kelurahan atau kecamatan. Pantau progresnya kapan saja.',
    image: stepDiproses,
    alt: 'Konfirmasi bahwa surat berhasil dikirim ke operator kelurahan atau kecamatan',
  },
  {
    title: 'Berkas selesai',
    description: 'Setelah surat disetujui, ambil surat Anda di kantor kelurahan atau kecamatan tujuan.',
    image: stepSelesai,
    alt: 'Detail berkas Surat Keterangan Domisili dengan status selesai 100%',
  },
]
