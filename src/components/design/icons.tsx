/** The design's inline icons (class "ico" is sized and stroked by the design CSS). */
type P = { className?: string; style?: React.CSSProperties }
const ico = (d: React.ReactNode) =>
  function Icon({ className = 'ico', style }: P) {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={style}>
        {d}
      </svg>
    )
  }

export const IArrow = ico(<path d="M5 12h14M12 5l7 7-7 7" />)
export const IChev = ico(<path d="m6 9 6 6 6-6" />)
export const ICheck = ico(<path d="M20 6 9 17l-5-5" />)
export const IMenu = ico(<path d="M4 6h16M4 12h16M4 18h16" />)
export const IClose = ico(<path d="M6 18 18 6M6 6l12 12" />)
export const ICal = ico(
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </>,
)
export const IUser = ico(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </>,
)
export const IPin = ico(
  <>
    <path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </>,
)
const phonePath = 'M20 15.5c-1.2 0-2.5-.2-3.6-.6a1 1 0 0 0-1 .25l-2.2 2.2a15 15 0 0 1-6.6-6.6l2.2-2.2a1 1 0 0 0 .25-1A11.4 11.4 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z'
export const IPhone = ({ className = 'ico' }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}>
    <path d={phonePath} />
  </svg>
)
export const IPhonePlain = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={phonePath} />
  </svg>
)
export const IGoogle = ({ className = 'gp-g' }: P) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FBBC05" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
    <path fill="#EA4335" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#34A853" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#4285F4" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
  </svg>
)
export const IFacebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />
  </svg>
)
export const IInstagram = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
  </svg>
)
export const ISocial = ({ platform }: { platform: string }) => (platform === 'instagram' ? <IInstagram /> : <IFacebook />)
