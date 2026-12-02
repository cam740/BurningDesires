/** Push an event to the GTM dataLayer (harmless when GTM is not loaded). */
export function pushEvent(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: unknown[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...data })
}

export const CONSENT_COOKIE = 'bd_consent'
export const CONSENT_EVENT = 'bd:open-consent'
