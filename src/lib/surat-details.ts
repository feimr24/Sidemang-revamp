import { cache } from 'react'
import { SURAT_KECAMATAN, SURAT_KELURAHAN, type Surat } from './content'
import { getPermitCatalogue } from './sidemang-api'

export type Requirement = {
  label: string
  note?: string
  conditional?: boolean
}

const pengantarRt: Requirement = { label: 'Surat Pengantar RT' }
const partnerIdentity: Requirement[] = [
  { label: 'KTP ayah pemohon' },
  { label: 'KTP ibu pemohon' },
  { label: 'KTP calon pasangan' },
  { label: 'KK calon pasangan' },
]
const marriageRequirements: Requirement[] = [
  { label: 'Surat Permohonan Izin Nikah dari RT' },
  ...partnerIdentity,
]

// The public detail pages list Pengantar RT as the common requirement. For forms
// that specify a dedicated RT letter, use that more specific entry once.
const requirementsBySlug: Record<string, Requirement[]> = {
  wna: [pengantarRt, { label: 'KITAS' }],
  'beda-nama': [
    pengantarRt,
    { label: 'Ijazah' },
    { label: 'Akta kelahiran' },
    { label: 'Dokumen penunjang lainnya' },
  ],
  'kematian-suami-istri': [pengantarRt, { label: 'KTP almarhum/almarhumah' }, { label: 'KK almarhum/almarhumah' }],
  'nikah-muslim': marriageRequirements,
  'nikah-nonmuslim': marriageRequirements,
  'dispensasi-nikah': [
    pengantarRt,
    { label: 'Surat Pernyataan Belum Menikah' },
    ...partnerIdentity,
    { label: 'Surat Pengajuan Pernikahan dari KUA' },
    { label: 'Akta cerai atau akta kematian', note: 'Untuk status cerai hidup atau cerai mati.', conditional: true },
  ],
}

// These detail URLs still resolve on the original site but aren't new
// catalogue entries. Keep them available for existing links.
const additionalDetailPages: Surat[] = [
  { name: 'Surat Keterangan Umum', path: '/kecamatan/surat/umum' },
  { name: 'Surat Keterangan Usaha', path: '/kelurahan/surat/usaha' },
  { name: 'Surat Keterangan Penguburan dan Pengabuan', path: '/kelurahan/surat/penguburan-pengabuan' },
]

const knownDetails = [...SURAT_KELURAHAN, ...SURAT_KECAMATAN, ...additionalDetailPages]
const knownPaths = new Set(knownDetails.map(({ path }) => path))

function toSuratDetail(surat: Surat) {
  const [, office, , slug] = surat.path.split('/')
  const title = surat.note ? `${surat.name} ${surat.note}` : surat.name
  const officeLabel = office === 'kecamatan' ? 'Kecamatan' : 'Kelurahan'
  const prefix = title.match(/^(Surat Keterangan|Surat Izin|Surat|Formulir)\s/)?.[0].trim() ?? ''
  const subject = title.slice(prefix.length).trim()

  return {
    ...surat,
    office,
    officeLabel,
    slug,
    title,
    prefix,
    subject,
    description: slug === 'domisili'
      ? 'Urus surat keterangan tempat tinggal melalui layanan kelurahan Kota Palembang.'
      : `Cek dokumen yang perlu disiapkan dan cara mengajukan surat melalui layanan ${office} Kota Palembang.`,
    requirements: requirementsBySlug[slug] ?? (knownPaths.has(surat.path) ? [pengantarRt] : []),
  }
}

export const getSuratDetails = cache(async () => {
  const { kelurahan, kecamatan } = await getPermitCatalogue()
  const routes = new Map(knownDetails.map((surat) => [surat.path, surat]))
  for (const surat of [...kelurahan, ...kecamatan]) routes.set(surat.path, surat)
  return [...routes.values()].map(toSuratDetail)
})

export type SuratDetail = ReturnType<typeof toSuratDetail>
