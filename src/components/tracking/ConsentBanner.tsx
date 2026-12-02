'use client'

import { useEffect, useRef, useState } from 'react'

import { CONSENT_COOKIE, CONSENT_EVENT, pushEvent } from './track'

export type ConsentCopy = {
  heading?: string | null
  text?: string | null
  acceptLabel?: string | null
  rejectLabel?: string | null
  manageLabel?: string | null
  saveLabel?: string | null
  necessaryLabel?: string | null
  necessaryText?: string | null
  analyticsLabel?: string | null
  analyticsText?: string | null
  marketingLabel?: string | null
  marketingText?: string | null
  policyLabel?: string | null
  policyUrl?: string | null
}

type Choice = { analytics: boolean; marketing: boolean }

const readChoice = (): Choice | null => {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
  if (!m) return null
  const v = decodeURIComponent(m[1])
  return { analytics: /a1/.test(v), marketing: /m1/.test(v) }
}

type W = Window & {
  gtag?: (...args: unknown[]) => void
  fbq?: (...args: unknown[]) => void
  __bdLoadPixel?: () => void
}

/** Store the choice (first-party cookie, 180 days) and pass it to Google Consent Mode and the Meta Pixel. */
function apply(choice: Choice) {
  const value = `a${choice.analytics ? 1 : 0}m${choice.marketing ? 1 : 0}`
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${60 * 60 * 24 * 180}; SameSite=Lax${secure}`
  const w = window as W
  const ads = choice.marketing ? 'granted' : 'denied'
  w.gtag?.('consent', 'update', {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: choice.analytics ? 'granted' : 'denied',
  })
  w.gtag?.('set', 'ads_data_redaction', !choice.marketing)
  if (choice.marketing) w.__bdLoadPixel?.()
  else w.fbq?.('consent', 'revoke')
  pushEvent('consent_update', { consent_analytics: choice.analytics, consent_marketing: choice.marketing })
}

/** Cookie banner (copy from Site settings → Tracking & cookies): Accept / Reject / Manage choices. */
export function ConsentBanner({ copy }: { copy: ConsentCopy }) {
  const [open, setOpen] = useState(false)
  const [manage, setManage] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stored = readChoice()
    // Show once per visitor until they choose; read the cookie after hydration (the page is static)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!stored) setOpen(true)
    const reopen = () => {
      const c = readChoice()
      setAnalytics(Boolean(c?.analytics))
      setMarketing(Boolean(c?.marketing))
      setManage(true)
      setOpen(true)
      requestAnimationFrame(() => ref.current?.focus())
    }
    window.addEventListener(CONSENT_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_EVENT, reopen)
  }, [])

  if (!open) return null
  const done = (c: Choice) => {
    apply(c)
    setOpen(false)
    setManage(false)
  }
  return (
    <div className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-h" aria-describedby="cookie-t" ref={ref} tabIndex={-1} data-surface="dark">
      <div className="cookie-in">
        <div className="cookie-txt">
          <p className="cookie-h" id="cookie-h">
            {copy.heading}
          </p>
          <p id="cookie-t">
            {copy.text}{' '}
            {copy.policyUrl ? (
              <a href={copy.policyUrl} className="cookie-lnk">
                {copy.policyLabel || copy.policyUrl}
              </a>
            ) : null}
          </p>
          {manage ? (
            <fieldset className="cookie-opts">
              <legend className="sr-only">{copy.manageLabel}</legend>
              <label className="cookie-opt">
                <input type="checkbox" checked disabled />
                <span>
                  <b>{copy.necessaryLabel}</b> {copy.necessaryText}
                </span>
              </label>
              <label className="cookie-opt">
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                <span>
                  <b>{copy.analyticsLabel}</b> {copy.analyticsText}
                </span>
              </label>
              <label className="cookie-opt">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                <span>
                  <b>{copy.marketingLabel}</b> {copy.marketingText}
                </span>
              </label>
            </fieldset>
          ) : null}
        </div>
        <div className="cookie-btns">
          {manage ? (
            <button type="button" className="btn" onClick={() => done({ analytics, marketing })}>
              {copy.saveLabel}
            </button>
          ) : (
            <button type="button" className="btn" onClick={() => done({ analytics: true, marketing: true })}>
              {copy.acceptLabel}
            </button>
          )}
          <button type="button" className="btn-out" onClick={() => done({ analytics: false, marketing: false })}>
            {copy.rejectLabel}
          </button>
          {manage ? null : (
            <button type="button" className="cookie-manage" onClick={() => setManage(true)} aria-expanded={false}>
              {copy.manageLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner with the current choices. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="ft-cookie" onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}>
      {label}
    </button>
  )
}
