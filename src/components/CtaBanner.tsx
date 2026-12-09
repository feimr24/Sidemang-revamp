import ctaPhone from '@/assets/cta-phone.webp'
import { LINKS } from '@/lib/content'
import { ButtonLink, CONTAINER } from './ui'
import { Reveal } from './Reveal'

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="py-24 sm:py-32">
      <div className={CONTAINER}>
        <Reveal>
          <div className="relative isolate grid overflow-hidden rounded-[32px] bg-brand lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
            <div
              aria-hidden
              className="bg-dots-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_90%_at_0%_0%,#000_10%,transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute -right-32 -top-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(108_99_255/0.6),transparent)] blur-2xl"
            />

            <div className="px-7 pt-12 sm:px-12 sm:pt-16 lg:self-center lg:py-20 lg:pl-16 lg:pr-0">
              <h2
                id="cta-title"
                className="font-display text-[27px] font-normal leading-[1.22] tracking-[-0.02em] text-white text-balance sm:text-[36px] lg:text-[34px] xl:text-[38px]"
              >
                Urus administrasi tanpa ribet.
                <br />
                <span className="text-white/75">Gunakan SIDEMANG sekarang!</span>
              </h2>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={LINKS.register} variant="inverse" size="lg" withArrow>
                  Daftar Sekarang
                </ButtonLink>
                <ButtonLink href={LINKS.login} variant="ghost-inverse" size="lg">
                  Login
                </ButtonLink>
              </div>
            </div>

            <img
              src={ctaPhone.src}
              alt=""
              width={1100}
              height={828}
              loading="lazy"
              draggable={false}
              className="pointer-events-none mt-10 w-[92%] select-none justify-self-end sm:w-[68%] lg:mt-12 lg:w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
