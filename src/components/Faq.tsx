'use client'

import { useId, useState, type ReactNode } from 'react'
import { Headset, MessageCircle, Plus } from 'lucide-react'
import { CONTACT, LINKS, SITE_URL } from '@/lib/content'
import type { FaqContent, Office } from '@/lib/sidemang-api'
import { ButtonLink, CONTAINER, SectionHeading, cx } from './ui'
import { Reveal } from './Reveal'

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-brand-deep underline decoration-brand-200 underline-offset-4 transition-colors duration-200 hover:decoration-brand-deep"
    >
      {children}
    </a>
  )
}

const fallbackFaqs = (counts: Record<Office, number>): Array<{ question: string; answer: ReactNode }> => [
  {
    question: 'Apa itu Sidemang?',
    answer: (
      <>
        <p>
          <strong>Sidemang</strong> (<em>Sistem Informasi aDministrasi onlinE MAsyarakat palembaNG</em>) adalah layanan
          administrasi online dari Pemerintah Kota Palembang yang mempermudah warga mengurus berbagai surat keterangan
          dan administrasi di tingkat kelurahan dan kecamatan tanpa harus datang ke kantor. Saat ini, Sidemang melayani{' '}
          <strong>{counts.kelurahan} jenis surat kelurahan</strong> dan{' '}
          <strong>{counts.kecamatan} jenis surat kecamatan</strong>, seperti surat keterangan umum, surat
          keterangan domisili, hingga formulir pengantar nikah.
        </p>
        <p>Sidemang juga terintegrasi dengan Disdukcapil untuk pengajuan akta kelahiran dan akta kematian secara online.</p>
        <p>
          Layanan ini tersedia di <InlineLink href={LINKS.playStore}>Play Store</InlineLink>,{' '}
          <InlineLink href={LINKS.appStore}>App Store</InlineLink>, dan{' '}
          <InlineLink href={SITE_URL}>website resmi Sidemang</InlineLink>.
        </p>
      </>
    ),
  },
  {
    question: 'Saya sudah mendaftar akun, tetapi tidak menerima email aktivasi. Apa yang harus dilakukan?',
    answer: (
      <p>
        Silakan kirimkan <strong>alamat email yang digunakan untuk mendaftar</strong> melalui{' '}
        <InlineLink href={LINKS.whatsapp}>WhatsApp Admin Sidemang</InlineLink>. Tim kami akan membantu melakukan
        aktivasi agar akun Sidemang Anda dapat digunakan.
      </p>
    ),
  },
  {
    question: 'Berapa lama proses pengajuan saya diselesaikan?',
    answer: (
      <p>
        Mohon sebutkan <strong>nama lengkap pemohon</strong> atau kirimkan <strong>screenshot pengajuan</strong> Anda
        melalui <InlineLink href={LINKS.whatsapp}>WhatsApp Admin Sidemang</InlineLink>. Admin akan menindaklanjuti ke
        operator terkait agar proses dapat segera diselesaikan.
      </p>
    ),
  },
]

export function Faq({ content, counts }: { content?: FaqContent; counts: Record<Office, number> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()
  const faqs = content?.items ?? fallbackFaqs(counts)

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-line bg-surface py-24 sm:py-32">
      <div className={cx(CONTAINER, 'grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] lg:gap-20')}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              id="faq-title"
              align="left"
              title={content?.title ?? 'Pertanyaan yang'}
              subtitle={content ? content.subtitle : 'sering diajukan.'}
            />
            <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                  <Headset aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-ink">Butuh bantuan seputar SIDEMANG?</p>
                  <p className="text-sm text-muted">Call Center / WA · {CONTACT.phoneDisplay}</p>
                </div>
              </div>
              <ButtonLink href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" size="sm" className="mt-5 w-full">
                <MessageCircle aria-hidden className="size-4" />
                Chat Admin via WhatsApp
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="border-t border-line">
            {faqs.map((faq, index) => {
              const open = openIndex === index
              const questionId = `${baseId}-q-${index}`
              const answerId = `${baseId}-a-${index}`
              return (
                <div key={'id' in faq ? faq.id : faq.question} className="border-b border-line">
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-[17px] font-medium leading-snug text-ink sm:text-lg">{faq.question}</span>
                      <span
                        aria-hidden
                        className={cx(
                          'grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-[background-color,color,box-shadow,rotate] duration-200 ease-out',
                          open
                            ? 'rotate-45 bg-brand text-white ring-brand'
                            : 'bg-white text-ink-2 ring-line group-hover:ring-ink/20',
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    inert={!open}
                    className={cx(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-4 pb-7 pr-4 text-[15.5px] leading-relaxed text-muted sm:pr-14 [&_a]:font-medium [&_a]:text-brand-deep [&_a]:underline [&_a]:decoration-brand-200 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-deep [&_strong]:font-semibold [&_strong]:text-ink-2">
                        {'html' in faq ? (
                          <div className="space-y-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: faq.html }} />
                        ) : faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
