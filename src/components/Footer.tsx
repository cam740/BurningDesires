import Image from 'next/image'

import type { Media } from '@/payload-types'
import { getGlobals } from '@/lib/payload'
import { mediaUrl, telHref } from '@/lib/utils'

import { SmartLink } from './CMSLink'
import { Mail, Phone, SocialIcon } from './Icons'

export async function Footer() {
  const { footer, settings } = await getGlobals()
  const logo = settings.logoLight as Media | null | undefined
  const phone = footer.phone || settings.phone || ''
  const email = footer.email || settings.email || ''
  const address = footer.address || settings.address || ''
  const socials = settings.socials || []
  const Socials = ({ className }: { className?: string }) => (
    <div className={className}>
      {socials.map((s) => (
        <a key={s.id || s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-beige transition-colors">
          <SocialIcon platform={s.platform} className="w-6 h-6" />
          <span className="sr-only">Follow us on {s.platform}</span>
        </a>
      ))}
    </div>
  )
  return (
    <footer className="bg-black text-white">
      <div className="container-custom py-16 md:py-20">
        <div className="text-center mb-8 md:mb-20">
          <div className="mb-6 md:mb-8">
            <Image src={logo?.url ? mediaUrl(logo.url) : '/theme/logo.svg'} alt={`${settings.siteName || 'Burning Desires'} logo`} width={188} height={71} className="mx-auto" unoptimized />
          </div>
          {footer.tagline ? <h3 className="text-[30px] md:text-[60px] font-serif font-medium leading-none mb-0">{footer.tagline}</h3> : null}
          {footer.subTagline ? <p className="text-[24px] md:text-[40px] font-serif italic leading-none mt-2 md:mt-3 mb-6 md:mb-0">{footer.subTagline}</p> : null}
        </div>

        {/* Mobile contact */}
        <Socials className="flex justify-center gap-4 md:hidden mb-6" />
        <div className="text-center md:hidden mb-6 space-y-3">
          {phone ? (
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-4 h-4 flex-shrink-0 text-white" />
              <a href={telHref(phone)} className="text-white text-[18px] font-cormorant-infant font-semibold hover:text-beige transition-colors">
                {phone}
              </a>
            </div>
          ) : null}
          {email ? (
            <div className="flex items-center justify-center gap-3">
              <Mail className="w-4 h-4 flex-shrink-0 text-white" />
              <a href={`mailto:${email}`} className="text-white text-[18px] font-serif font-semibold hover:text-beige transition-colors">
                {email}
              </a>
            </div>
          ) : null}
          {address ? <p className="leading-relaxed text-[13px] font-sans whitespace-pre-line">{address}</p> : null}
        </div>
        <div className="h-px bg-white/20 mb-6 md:hidden" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mb-8 md:mb-16">
          {(footer.menus || []).map((m) => (
            <div key={m.id || m.title}>
              <h4 className="text-[#808080] font-sans font-normal mb-4 md:mb-6 text-base">{m.title}</h4>
              <ul className="space-y-2 md:space-y-3">
                {(m.links || []).map((l) => (
                  <li key={l.id || l.url + l.label}>
                    <SmartLink href={l.url} className="text-white hover:text-beige transition-colors uppercase text-[14px] md:text-[18px] font-serif font-semibold">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="hidden md:block">
            <h4 className="text-[#808080] font-sans font-normal mb-6 text-base">{footer.contactHeading || 'Contact'}</h4>
            <ul className="space-y-3">
              {phone ? (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0 text-white" />
                  <a href={telHref(phone)} className="text-white text-[20px] font-cormorant-infant font-semibold hover:text-beige transition-colors">
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0 text-white" />
                  <a href={`mailto:${email}`} className="text-white text-[20px] font-serif font-semibold hover:text-beige transition-colors">
                    {email}
                  </a>
                </li>
              ) : null}
              {address ? (
                <li className="flex items-start gap-3">
                  <span className="w-4 h-4 flex-shrink-0" />
                  <span className="leading-relaxed text-[13px] font-sans whitespace-pre-line">{address}</span>
                </li>
              ) : null}
            </ul>
          </div>
          <div className="hidden md:block">
            <h4 className="text-[#808080] font-sans font-normal mb-6 text-base">{footer.followHeading || 'Follow us'}</h4>
            <Socials className="flex gap-4" />
          </div>
        </div>
        <div className="h-px bg-white/20 mb-6 md:mb-10" />
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8">
          {footer.copyright ? <p className="text-sm font-sans text-center">{footer.copyright}</p> : null}
          {footer.legalLinks?.length ? (
            <div className="flex gap-4 md:gap-6 text-sm font-sans flex-wrap justify-center">
              {footer.legalLinks.map((l) => (
                <SmartLink key={l.id || l.url} href={l.url} className="hover:text-beige">
                  {l.label}
                </SmartLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
