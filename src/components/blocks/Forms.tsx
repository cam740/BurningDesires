import Image from 'next/image'

import { SmartLink } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { ArrowLeft, Mail, PhoneSolid, SocialIcon } from '@/components/Icons'
import { RichText } from '@/components/RichText'
import type { AppointmentBlock, ContactDetailsBlock, ContactFormBlock, Form, FormBlockType, Media, Setting } from '@/payload-types'
import { mediaUrl, telHref } from '@/lib/utils'

import { Lines, TrustBar } from './shared'

const formOf = (f: unknown) => (f && typeof f === 'object' ? (f as Form) : null)

/** Text beside a form on the dark panel (the redesign's "Supplied and installed across the North West"). */
export function FormBlock({ block }: { block: FormBlockType }) {
  const form = formOf(block.form)
  return (
    <section className="u-panel-dark py-14 lg:py-[100px]" data-surface="dark">
      <div className="u-wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Lines as="h2" text={block.heading} className="block font-display text-[36px] leading-[1] text-white md:text-[49px]" />
            <RichText data={block.content} className="rt rt-sm mt-6 max-w-[530px]" />
          </div>
          <div>{form ? <FormRenderer form={form} dark /> : null}</div>
        </div>
      </div>
    </section>
  )
}

/** Contact page intro: large heading beside the enquiry form in a white card. */
export function ContactForm({ block }: { block: ContactFormBlock }) {
  const form = formOf(block.form)
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <Lines as="h1" text={block.heading} className="block u-t-h2" />
          <div className="u-card p-6 md:p-10">
            {block.formHeading ? <h2 className="mb-6 font-display text-[30px] leading-[1.05] text-ink md:text-[36px]">{block.formHeading}</h2> : null}
            {form ? <FormRenderer form={form} /> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Contact details as the redesign's info cards: logo, visit (address and hours), contact, follow. */
export function ContactDetails({ block, settings }: { block: ContactDetailsBlock; settings: Setting }) {
  const logo = settings.logo as Media | null | undefined
  const address = [settings.address, settings.openingHours].filter(Boolean).join('\n\n')
  const card = 'bg-panel px-6 py-7'
  const label = 'mb-3 text-[18px] font-bold leading-tight text-ink'
  return (
    <section className="u-sec-tight bg-cream">
      <div className="u-wrap">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={`${card} flex items-center justify-center bg-white`}>
            <div className="relative h-[60px] w-full max-w-[200px]">
              <Image src={logo?.url ? mediaUrl(logo.url) : '/theme/logo-scrolled.svg'} alt={`${settings.siteName || ''} logo`} fill className="object-contain" unoptimized />
            </div>
          </div>
          <div className={card}>
            <h3 className={label}>{block.visitLabel}</h3>
            <address className="whitespace-pre-line text-[15px] not-italic leading-relaxed text-body">{address}</address>
          </div>
          <div className={card}>
            <h3 className={label}>{block.contactLabel}</h3>
            {settings.phone ? (
              <a href={telHref(settings.phone)} className="flex items-center gap-2 text-[22px] font-bold text-ink hover:text-bronze">
                <PhoneSolid className="h-[18px] w-[18px]" />
                {settings.phone}
              </a>
            ) : null}
            {settings.email ? (
              <a href={`mailto:${settings.email}`} className="mt-2 flex items-center gap-2 break-all font-semibold text-bronze underline underline-offset-[3px] hover:text-ink">
                <Mail className="h-[18px] w-[18px] flex-none" />
                {settings.email}
              </a>
            ) : null}
          </div>
          <div className={card}>
            <h3 className={label}>{block.followLabel}</h3>
            <div className="flex gap-3">
              {(settings.socials || []).map((s) => (
                <a
                  key={s.id || s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-bronze-2/50 text-ink transition-colors hover:border-bronze hover:text-bronze"
                >
                  <SocialIcon platform={s.platform} className="h-5 w-5" />
                  <span className="sr-only">Follow us on {s.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The /book-a-visit landing page (no header or footer). */
export function Appointment({ block, settings }: { block: AppointmentBlock; settings: Setting }) {
  const form = formOf(block.form)
  return (
    <div className="min-h-screen bg-cream py-8 md:py-12">
      <div className="u-wrap max-w-[1040px]">
        <SmartLink href="/" className="u-lnk mb-8 text-[16px] md:mb-10">
          <ArrowLeft className="h-5 w-5" />
          <span>{block.backLabel || 'Back'}</span>
        </SmartLink>
        <div className="u-card p-6 md:p-12 lg:p-16">
          <Lines as="h1" text={block.heading} className="mb-10 block text-center u-t-h2 md:mb-14" />
          {form ? (
            <FormRenderer
              form={form}
              variant="appointment"
              afterSubmit={block.showTrustBar ? <TrustBar settings={settings} compact className="mt-6 border-t border-line pt-4" /> : null}
            />
          ) : null}
          {block.note ? (
            <div className="mx-auto max-w-[800px] pt-4">
              <p className="text-center text-[14px] leading-relaxed text-muted">{block.note}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
