import Image from 'next/image'

import { SmartLink } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { ArrowLeft, Mail, Phone, SocialIcon } from '@/components/Icons'
import { RichText } from '@/components/RichText'
import type { AppointmentBlock, ContactDetailsBlock, ContactFormBlock, Form, FormBlockType, Media, Setting } from '@/payload-types'
import { mediaUrl, telHref } from '@/lib/utils'

import { Divider, Lines, TrustBar } from './shared'

const formOf = (f: unknown) => (f && typeof f === 'object' ? (f as Form) : null)

export function FormBlock({ block }: { block: FormBlockType }) {
  const form = formOf(block.form)
  return (
    <section className="section-padding bg-white mb-8 md:mb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          <div>
            <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[40px] font-serif font-medium text-black uppercase mb-6 md:mb-8" />
            <RichText data={block.content} className="rt" />
          </div>
          <div>{form ? <FormRenderer form={form} /> : null}</div>
        </div>
      </div>
    </section>
  )
}

export function ContactForm({ block }: { block: ContactFormBlock }) {
  const form = formOf(block.form)
  return (
    <>
      <section className="pt-6 pb-10 md:pt-6 md:pb-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <Lines
              as="h1"
              text={block.heading}
              className="block text-[30px] md:text-[50px] leading-[36px] md:leading-[60px] font-serif font-medium text-black text-center md:text-left md:max-w-[80%] lg:max-w-none uppercase"
            />
            <div>
              {block.formHeading ? (
                <h2 className="text-[25px] md:text-[32px] leading-tight font-serif font-medium text-black uppercase text-center md:text-left mb-6">{block.formHeading}</h2>
              ) : null}
              {form ? <FormRenderer form={form} /> : null}
            </div>
          </div>
        </div>
      </section>
      <div className="container-custom">
        <Divider />
      </div>
    </>
  )
}

export function ContactDetails({ block, settings }: { block: ContactDetailsBlock; settings: Setting }) {
  const logo = settings.logo as Media | null | undefined
  const address = [settings.address, settings.openingHours].filter(Boolean).join('\n\n')
  return (
    <>
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            <div className="text-center md:text-left py-8 md:py-12 md:border-r border-[#808080] px-4 md:px-8">
              <div className="relative w-auto h-[48px] md:h-[54px] mx-auto md:mx-0">
                <Image src={logo?.url ? mediaUrl(logo.url) : '/theme/logo-scrolled.svg'} alt={`${settings.siteName || ''} logo`} fill className="object-contain md:object-left" unoptimized />
              </div>
            </div>
            <div className="text-center md:text-left py-8 md:py-12 md:border-r border-[#808080] px-4 md:px-8">
              <h3 className="text-[14px] md:text-[16px] font-sans font-normal text-[#808080] uppercase mb-3">{block.visitLabel}</h3>
              <address className="text-[14px] md:text-[16px] font-serif font-normal text-black not-italic leading-relaxed whitespace-pre-line">{address}</address>
            </div>
            <div className="text-center md:text-left py-8 md:py-12 md:border-r border-[#808080] px-4 md:px-8">
              <h3 className="text-[14px] md:text-[16px] font-sans font-normal text-[#808080] uppercase mb-3">{block.contactLabel}</h3>
              {settings.phone ? (
                <a href={telHref(settings.phone)} className="flex items-center justify-center md:justify-start gap-3 text-[20px] md:text-[24px] font-cormorant-infant font-semibold text-black hover:text-beige">
                  <Phone className="w-5 h-5" />
                  {settings.phone}
                </a>
              ) : null}
              {settings.email ? (
                <a href={`mailto:${settings.email}`} className="flex items-center justify-center md:justify-start gap-3 text-[16px] md:text-[18px] font-serif font-medium text-black hover:text-beige mt-2">
                  <Mail className="w-5 h-5" />
                  {settings.email}
                </a>
              ) : null}
            </div>
            <div className="text-center md:text-left py-8 md:py-12 px-4 md:px-8">
              <h3 className="text-[14px] md:text-[16px] font-sans font-normal text-[#808080] uppercase mb-4">{block.followLabel}</h3>
              <div className="flex justify-center md:justify-start gap-4">
                {(settings.socials || []).map((s) => (
                  <a key={s.id || s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-black hover:text-beige transition-colors">
                    <SocialIcon platform={s.platform} className="w-6 h-6" />
                    <span className="sr-only">Follow us on {s.platform}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container-custom">
        <Divider className="mb-12 md:mb-16" />
      </div>
    </>
  )
}

export function Appointment({ block, settings }: { block: AppointmentBlock; settings: Setting }) {
  const form = formOf(block.form)
  return (
    <div className="min-h-screen bg-[#F5F5F5] py-8 md:py-12">
      <div className="container-custom max-w-[1200px]">
        <SmartLink href="/" className="inline-flex items-center gap-2 text-black hover:text-beige transition-colors mb-8 md:mb-12">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[16px] font-serif">{block.backLabel || 'Back'}</span>
        </SmartLink>
        <div className="bg-white shadow-sm p-8 md:p-12 lg:p-16">
          <Lines as="h1" text={block.heading} className="block text-[32px] md:text-[40px] lg:text-[48px] leading-[1.2] font-serif font-normal text-black text-center mb-12 md:mb-16 uppercase" />
          {form ? (
            <FormRenderer
              form={form}
              variant="appointment"
              afterSubmit={block.showTrustBar ? <TrustBar settings={settings} className="mt-4" /> : null}
            />
          ) : null}
          {block.note ? (
            <div className="pt-4 max-w-[800px] mx-auto">
              <p className="text-[13px] md:text-[14px] font-sans text-gray-500 text-center leading-relaxed">{block.note}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
