import type { CSSProperties, ReactNode } from 'react'

import { getGlobals } from '@/lib/payload'
import type { Media } from '@/payload-types'
import { media as asMedia, mediaUrl } from '@/lib/utils'

import { ConsentBanner, CookieSettingsButton } from '@/components/tracking/ConsentBanner'

import { DesignHeader, type DNav } from './DesignHeader'
import { IPhone, ISocial } from './icons'
import { A, Br, starText, telOf } from './ui'

export type Template = 'main' | 'services' | 'location' | 'about' | 'contact' | 'bloghub' | 'blogpost'

/** Bump when public/design/css changes so browsers fetch the new file. */
const CSS_VERSION = '13'

/** The design's stylesheet for one template (scoped to .tpl-<name>); React hoists it into <head>. */
export function TemplateCss({ template }: { template: Template }) {
  return (
    <>
      <link rel="stylesheet" href={`/design/css/${template}.css?v=${CSS_VERSION}`} precedence="design" />
      <link rel="stylesheet" href={`/design/css/overrides.css?v=${CSS_VERSION}`} precedence="design-overrides" />
      <link rel="stylesheet" href={`/design/css/estimator.css?v=${CSS_VERSION}`} precedence="design-overrides" />
    </>
  )
}

async function headerProps() {
  const { header, settings } = await getGlobals()
  const logo = asMedia(settings.logo) as Media | null
  const nav: DNav[] = (header.navItems || []).map((n) => ({
    label: n.label,
    url: n.url || '#',
    right: Boolean(n.right),
    children: (n.children || []).map((c) => ({ label: c.label, url: c.url || '#' })),
  }))
  const mobileNav = (header.mobileNav?.length ? header.mobileNav : header.navItems || []).map((l) => ({ label: l.label, url: l.url || '#' }))
  return {
    logo: logo?.url ? mediaUrl(logo.url) : '/theme/logo-scrolled.svg',
    siteName: settings.siteName || 'Burning Desires',
    nav,
    phone: settings.phone || null,
    tel: telOf(settings.phone),
    cta: header.ctaUrl ? { label: header.ctaLabel || '', url: header.ctaUrl } : null,
    mobileNav,
    mobileCta: header.mobilePrimaryUrl ? { label: header.mobilePrimaryLabel || '', url: header.mobilePrimaryUrl } : null,
  }
}

/** Accreditation badge positions from the design's footer column (first three logos). */
const badgePos: CSSProperties[] = [
  { position: 'absolute', left: 44.5, top: -2.7, width: 59, height: 67 },
  { position: 'absolute', left: 24.5, top: 84.3, width: 99, height: 43 },
  { position: 'absolute', left: 34.5, top: 165.3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, textDecoration: 'none' },
]

async function Footer({ template }: { template: Template }) {
  const flow = template !== 'main'
  const { footer, settings } = await getGlobals()
  const logo = asMedia(settings.logoLight) as Media | null
  // One source for contact details: Site settings (the footer's own fields are no longer used)
  const phone = settings.phone || ''
  const email = settings.email || ''
  const address = settings.address || ''
  const groups = (footer.linkGroups || []).filter((g) => g.links?.length)
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo?.url ? mediaUrl(logo.url) : '/theme/logo.svg'}
              alt={settings.siteName || 'Burning Desires'}
              style={{ width: 182, height: 'auto' }}
              loading="lazy"
              decoding="async"
            />
            {footer.tagline ? (
              <p style={{ marginTop: 12, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 24, lineHeight: '28.6px', color: '#FFFFFF' }}>{footer.tagline}</p>
            ) : null}
            {footer.subTagline ? (
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 17, lineHeight: '32px', color: '#E4C49B' }}>{footer.subTagline}</p>
            ) : null}
          </div>
          {(footer.menus || []).map((m, i) => (
            <nav key={m.id || m.title} aria-label={i === 0 ? 'Footer menu' : m.title}>
              <h2 className="ft-h">{m.title}</h2>
              <ul>
                {(m.links || []).map((l) => (
                  <li key={l.id || l.url + l.label}>
                    <A href={l.url}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="ft-h">{footer.contactHeading || 'Contact'}</h2>
            {address ? (
              <p style={{ lineHeight: '24px' }}>
                <Br text={address} />
              </p>
            ) : null}
            {phone ? (
              <a className="ft-tel" href={telOf(phone)}>
                <IPhone className="" />
                {phone}
              </a>
            ) : null}
            <br />
            {email ? (
              <a className="ft-mail" href={`mailto:${email}`}>
                {email}
              </a>
            ) : null}
            {footer.hours?.length ? (
              <div className="hours">
                {footer.hours.map((h) => [<span key={`${h.id}l`}>{h.label}</span>, <span key={`${h.id}v`}>{h.value}</span>])}
              </div>
            ) : null}
          </div>
          <div className="badges">
            {(footer.accreditations || []).map((a, i) => {
              const m = asMedia(a.image) as Media | null
              if (!m?.url) return null
              const natural: CSSProperties = { width: m.width || undefined, height: m.height || undefined }
              const pos: CSSProperties = flow
                ? a.stars
                  ? { display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none' }
                  : natural
                : badgePos[i] || { position: 'relative', display: 'block', marginTop: 12 }
              const imgStyle: CSSProperties = a.stars ? (flow ? { width: 'auto', height: 22 } : { width: 71, height: 'auto' }) : a.url ? { width: '100%', height: '100%' } : pos
              // eslint-disable-next-line @next/next/no-img-element
              const img = <img src={mediaUrl(m.url)} alt={m.alt || ''} style={imgStyle} loading="lazy" decoding="async" />
              const stars = a.stars ? (
                <span className="gstars" aria-hidden="true" style={flow ? undefined : { fontSize: 14 }}>
                  {starText(settings.googleRating)}
                </span>
              ) : null
              if (a.url || a.stars)
                return (
                  <A key={a.id || i} href={a.url || settings.googleReviewsUrl || '#'} style={a.stars ? pos : { ...pos, display: 'block' }}>
                    {img}
                    {stars}
                  </A>
                )
              return flow ? <span key={a.id || i} style={{ display: 'contents' }}>{img}</span> : <span key={a.id || i}>{img}</span>
            })}
          </div>
        </div>
        {groups.length ? (
          <div className="ft-groups">
            {groups.map((g) => (
              <nav key={g.id || g.title} aria-label={g.title} className="ft-group">
                <h2 className="ft-h">{g.title}</h2>
                <ul>
                  {(g.links || []).map((l) => (
                    <li key={l.id || l.url}>
                      <A href={l.url}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        ) : null}
        <div className="ft-bot">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontWeight: 700, color: '#FFFFFF', fontSize: 16 }}>{footer.followHeading || 'Follow us'}</span>
            {(settings.socials || []).map((s) => (
              <a key={s.id || s.url} className="soc" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${s.platform[0].toUpperCase()}${s.platform.slice(1)}`}>
                <ISocial platform={s.platform} />
              </a>
            ))}
          </div>
          <div className="ft-legal">
            {(footer.legalLinks || []).map((l) => (
              <A key={l.id || l.url} href={l.url}>
                {l.label}
              </A>
            ))}
            {settings.consent?.settingsLinkLabel ? <CookieSettingsButton label={settings.consent.settingsLinkLabel} /> : null}
            <p style={{ fontSize: 14, lineHeight: '22.4px', color: '#A39A90' }}>{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

async function Consent() {
  const { settings } = await getGlobals()
  const c = settings.consent
  if (!c) return null
  return <ConsentBanner copy={c} />
}

async function MobileBar() {
  const { header, settings } = await getGlobals()
  const bar = header.mobileBar
  if (!bar?.url) return null
  return (
    <div className="mbar">
      {settings.phone ? (
        <a className="btn-out" href={telOf(settings.phone)} style={{ background: 'transparent', color: '#FFFFFF', borderColor: '#E4C49B' }}>
          {bar.callLabel || settings.phone}
        </a>
      ) : null}
      <A className="btn" href={bar.url}>
        {bar.label}
      </A>
    </div>
  )
}

/**
 * Page chrome from the redesign. With `full`, the page content is design markup too and sits
 * inside the same `.bd.tpl-*` wrapper; otherwise only the header and footer are design-styled.
 */
export async function DesignShell({ template, children, full }: { template: Template; children: ReactNode; full: boolean }) {
  const hp = await headerProps()
  const cls = `bd tpl-${template}`
  if (full) {
    return (
      <div className={cls}>
        <TemplateCss template={template} />
        <DesignHeader {...hp} />
        <main className="v3" id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer template={template} />
        <MobileBar />
        <Consent />
      </div>
    )
  }
  return (
    <>
      <TemplateCss template={template} />
      <div className={cls} style={{ overflow: 'visible', position: 'sticky', top: 0, zIndex: 50 }}>
        <DesignHeader {...hp} />
      </div>
      {children}
      <div className={cls}>
        <Footer template={template} />
        <MobileBar />
        <Consent />
      </div>
    </>
  )
}

export { IPhone }
