import 'server-only'
import { cache } from 'react'
import sanitizeHtml from 'sanitize-html'
import { SITE_URL, SURAT_KECAMATAN, SURAT_KELURAHAN, type Surat } from './content'

const FAQ_URL = 'https://diskominfo.palembang.go.id/api/faq-sidemang?populate=*'

export type Office = 'kelurahan' | 'kecamatan'
export type PermitCatalogue = Record<Office, Surat[]>

export type FaqContent = {
  title: string
  subtitle?: string
  items: Array<{ id: string; question: string; html: string }>
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined
}

async function fetchJson(url: string, source: string, authorization?: string): Promise<unknown> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        ...(authorization ? { Authorization: authorization } : {}),
      },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    })

    if (response.ok) return await response.json()
    console.warn(`[SIDEMANG] ${source} returned HTTP ${response.status}. Using local content.`)
  } catch {
    console.warn(`[SIDEMANG] ${source} is unavailable. Using local content.`)
  }
}

async function fetchPermits(office: Office, apiArea: string, fallback: Surat[]): Promise<Surat[]> {
  const data = await fetchJson(`${SITE_URL}/api/${apiArea}/list/permit-classification`, `Catalogue (${office})`)
  if (!Array.isArray(data)) return fallback

  const validPath = new RegExp(`^/${office}/surat/[a-z0-9]+(?:-[a-z0-9]+)*$`)
  const notes = new Map(fallback.map(({ path, note }) => [path, note]))
  const items = new Map<string, Surat>()

  for (const row of data) {
    const entry = asRecord(row)
    const { permitName, path } = entry ?? {}
    if (typeof permitName !== 'string' || !permitName.trim() || typeof path !== 'string' || !validPath.test(path)) continue
    const note = notes.get(path)
    items.set(path, { name: permitName.trim(), path, ...(note ? { note } : {}) })
  }

  return items.size || data.length === 0 ? [...items.values()] : fallback
}

async function fetchCatalogue(): Promise<PermitCatalogue> {
  const [kelurahan, kecamatan] = await Promise.all([
    fetchPermits('kelurahan', 'subdistricts', SURAT_KELURAHAN),
    fetchPermits('kecamatan', 'districts', SURAT_KECAMATAN),
  ])
  return { kelurahan, kecamatan }
}

// During a static build each worker reuses the catalogue for all the pages it renders.
let buildCatalogue: Promise<PermitCatalogue> | undefined

export const getPermitCatalogue = cache(() => (
  process.env.NODE_ENV === 'production' ? (buildCatalogue ??= fetchCatalogue()) : fetchCatalogue()
))

export async function getFaqContent(): Promise<FaqContent | undefined> {
  const token = process.env.SIDEMANG_FAQ_API_TOKEN?.trim()
  if (!token) return

  const result = asRecord(await fetchJson(FAQ_URL, 'FAQ', `Bearer ${token}`))
  const attributes = asRecord(asRecord(result?.data)?.attributes)
  const { title, subtitle, dropdown } = attributes ?? {}
  if (typeof title !== 'string' || !title.trim() || !Array.isArray(dropdown)) return

  const items: FaqContent['items'] = []
  for (const entry of dropdown) {
    const { id, title: question, content } = asRecord(entry) ?? {}
    if (typeof question !== 'string' || !question.trim() || typeof content !== 'string') continue

    const html = sanitizeHtml(content, {
      allowedTags: ['p', 'br', 'strong', 'b', 'em', 'i', 'a', 'ul', 'ol', 'li'],
      allowedAttributes: { a: ['href', 'target', 'rel'] },
      allowedSchemes: ['https', 'mailto', 'tel'],
      allowProtocolRelative: false,
      transformTags: { a: sanitizeHtml.simpleTransform('a', { target: '_blank', rel: 'noopener noreferrer' }) },
      exclusiveFilter: (frame) => frame.tag === 'p' && !frame.text.trim(),
    }).trim()
    if (html) items.push({ id: `${id ?? 'faq'}-${items.length}`, question: question.trim(), html })
  }

  if (!items.length) return
  return {
    title: title.trim(),
    subtitle: typeof subtitle === 'string' ? subtitle.trim() || undefined : undefined,
    items,
  }
}
