import Image from 'next/image'

import type { Media } from '@/payload-types'
import { getGlobals } from '@/lib/payload'
import { media as asMedia, mediaUrl, telHref } from '@/lib/utils'

import { SmartLink } from './CMSLink'
import { PhoneSolid, SocialIcon } from './Icons'

/** Dark footer from the redesign: brand column, menus, contact column, accreditation logos, socials and copyright. */
export async function Footer() {
  const { footer, settings } = await getGlobals()
  const logo = settings.logoLight as Media | null | undefined
  const phone = footer.phone || settings.phone || ''
  const email = footer.email || settings.email || ''
  const address = footer.address || settings.address || ''
  const socials = settings.socials || []
  const logos = (footer.accreditations || []).map((a) => ({ ...a, m: asMedia(a.image) })).filter((a) => a.m?.url)
  const colTitle = 'mb-4 text-[16px] font-bold leading-[1.3] text-white'
  return (
    <footer className="bg-ink text-[15px] text-footer-text" data-surface="dark">
      <div className="u-wrap pt-14 md:pt-[72px]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-footer-line pb-12 md:grid-cols-4 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr_auto]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Image
              src={logo?.url ? mediaUrl(logo.url) : '/theme/logo.svg'}
              alt={`${settings.siteName || 'Burning Desires'} logo`}
              width={150}
              height={57}
              className="h-auto w-[150px]"
              unoptimized
            />
            {footer.tagline ? (
              <h3 className="mt-4 font-display text-[24px] leading-[1.15] text-white lowercase first-letter:uppercase">{footer.tagline}</h3>
            ) : null}
            {footer.subTagline ? <p className="mt-1 font-serif text-[18px] italic text-footer-text">{footer.subTagline}</p> : null}
          </div>

          {(footer.menus || []).map((m) => (
            <div key={m.id || m.title}>
              <h4 className={colTitle}>{m.title}</h4>
              <ul className="grid gap-[10px] leading-6">
                {(m.links || []).map((l) => (
                  <li key={l.id || l.url + l.label}>
                    <SmartLink href={l.url} className="text-sand transition-colors hover:text-white">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h4 className={colTitle}>{footer.contactHeading || 'Contact'}</h4>
            {address ? <address className="not-italic leading-6 whitespace-pre-line">{address}</address> : null}
            {phone ? (
              <a href={telHref(phone)} className="mt-3 inline-flex items-center gap-[6px] text-[18px] font-bold text-sand underline underline-offset-[3px] hover:text-white">
                <PhoneSolid className="h-[13px] w-[13px]" />
                {phone}
              </a>
            ) : null}
            {email ? (
              <p className="mt-1">
                <a href={`mailto:${email}`} className="break-all text-sand underline underline-offset-[3px] hover:text-white">
                  {email}
                </a>
              </p>
            ) : null}
          </div>

          {logos.length ? (
            <ul className="col-span-2 flex flex-wrap items-center gap-5 md:col-span-4 lg:col-span-1 lg:flex-col lg:items-end">
              {logos.map((a, i) => {
                const img = (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(a.m!.url)} alt={a.m!.alt || ''} className="h-auto max-h-[60px] w-auto max-w-[90px] object-contain" loading="lazy" />
                )
                return (
                  <li key={a.id || i}>
                    {a.url ? (
                      <SmartLink href={a.url} className="block hover:opacity-80">
                        {img}
                      </SmartLink>
                    ) : (
                      img
                    )}
                  </li>
                )
              })}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <h4 className="text-[16px] font-bold text-white">{footer.followHeading || 'Follow us'}</h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.id || s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-footer-line text-white transition-colors hover:border-sand hover:text-sand"
                >
                  <SocialIcon platform={s.platform} className="h-[18px] w-[18px]" />
                  <span className="sr-only">Follow us on {s.platform}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 text-[14px] md:flex-row md:items-center md:gap-6">
            {footer.copyright ? <p>{footer.copyright}</p> : null}
            {footer.legalLinks?.length ? (
              <ul className="flex flex-wrap gap-4">
                {footer.legalLinks.map((l) => (
                  <li key={l.id || l.url}>
                    <SmartLink href={l.url} className="underline underline-offset-[3px] hover:text-white">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  )
}
