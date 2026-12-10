'use client'

import { useState } from 'react'
import { Check, FileText } from 'lucide-react'
import { LINKS } from '@/lib/content'
import type { Requirement } from '@/lib/surat-details'

export function RequirementChecklist({ requirements }: { requirements: Requirement[] }) {
  const [checked, setChecked] = useState<string[]>([])
  const required = requirements.filter(({ conditional }) => !conditional)
  const ready = required.filter(({ label }) => checked.includes(label)).length
  const progressLabel = required.length === requirements.length ? 'Dokumen siap' : 'Dokumen wajib siap'

  return (
    <section id="persyaratan" aria-labelledby="requirements-title" className="rounded-[26px] border border-line bg-white p-6 sm:p-8">
      <h2 id="requirements-title" className="font-display text-[26px] tracking-[-.025em] text-ink sm:text-[30px]">Persyaratan</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {requirements.length ? 'Tandai dokumen yang sudah Anda siapkan.' : (
          <>
            Daftar persyaratan belum tersedia. {' '}
            <a href={LINKS.whatsapp} className="font-medium text-brand-deep hover:underline">Hubungi Admin SIDEMANG</a> untuk memeriksa dokumen yang diperlukan.
          </>
        )}
      </p>

      {required.length > 0 && (
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-muted">
            <span aria-hidden="true">{progressLabel}</span>
            <output className="tabular-nums" aria-label={progressLabel}>{ready} / {required.length}</output>
          </div>
          <progress className="surat-meter" aria-label={progressLabel} value={ready} max={required.length} />
        </div>
      )}

      {requirements.length > 0 && <ul className="mt-4 grid gap-2.5">
        {requirements.map(({ label, note }, index) => (
          <li key={label}>
            <label className="surat-requirement flex cursor-pointer items-center gap-3 rounded-2xl border border-line bg-brand-50/50 p-3.5 sm:gap-4 sm:p-4">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-deep ring-1 ring-brand-100">
                <FileText className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span id={`requirement-${index}`} className="block text-sm font-semibold text-ink sm:text-base">{label}</span>
                <span id={`requirement-hint-${index}`} className="mt-0.5 block text-xs leading-snug text-muted sm:text-sm">
                  {note ?? (requirements.length === 1 ? 'Siapkan salinan untuk diunggah.' : null)}
                </span>
              </span>
              <span className="relative grid size-6 shrink-0 place-items-center">
                <input
                  type="checkbox"
                  aria-labelledby={`requirement-${index}`}
                  aria-describedby={note || requirements.length === 1 ? `requirement-hint-${index}` : undefined}
                  className="surat-check peer absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-md"
                  checked={checked.includes(label)}
                  onChange={(event) => {
                    const selected = event.currentTarget.checked
                    setChecked((previous) => selected ? [...previous, label] : previous.filter((item) => item !== label))
                  }}
                />
                <Check aria-hidden="true" className="pointer-events-none relative size-4 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
              </span>
            </label>
          </li>
        ))}
      </ul>}
    </section>
  )
}
