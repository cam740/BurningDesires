'use client'

import { type CSSProperties, type FormEvent, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type { Form } from '@/payload-types'

import { pushEvent } from '@/components/tracking/track'

import { submitForm } from './Forms'
import { IArrow, IClose } from './icons'

/* ------------------------------------------------------------------ */
/* Copy (built on the server from the "Online estimate" global)        */
/* ------------------------------------------------------------------ */

export type Fire = 'gas' | 'electric' | 'wood' | 'bio'
type Opt = { label: string; text?: string }
export type EstCopy = {
  cardTitle: string
  typeQuestion: string
  fires: Record<Fire, string>
  installQuestion: string
  install: Opt
  supplyOnly: Opt
  tierQuestion: string
  tierText: string
  essential: Opt
  mid: Opt
  statement: Opt
  settingQuestion: string
  mediaWall: Opt
  surround: Opt
  fireOnly: Opt
  newOrExistingQuestion: string
  newMediaWall: Opt
  existingMediaWall: Opt
  newSurround: Opt
  existingSurround: Opt
  hearthQuestion: string
  hearthText: string
  chimneyQuestion: string
  yes: string
  no: string
  notSure: string
  gasNote: string
  woodNote: string
  detailsQuestion: string
  firstNameLabel: string
  phoneLabel: string
  emailLabel: string
  submitLabel: string
  errorText: string
  doneEyebrow: string
  doneTitle: string
  doneText: string
  callTitle: string
  callText: string
  bookTitle: string
  bookText: string
  bookUrl: string
  backLabel: string
  closeLabel: string
  dialogLabel: string
  showPrices: boolean
  priceLabel: string
  priceNote: string
  prices: { fire: Fire; tier: Tier; low: number; high: number }[]
  logo: string
  siteName: string
  phone: string | null
  tel: string
}
type Tier = 'essential' | 'mid' | 'statement'

export const FIRES: Fire[] = ['gas', 'electric', 'wood', 'bio']

/* ------------------------------------------------------------------ */
/* Icons from the design                                               */
/* ------------------------------------------------------------------ */

const icoProps = {
  className: 'hm-ic',
  viewBox: '0 0 48 48',
  'aria-hidden': true,
  fill: 'currentColor',
  stroke: 'currentColor',
  strokeWidth: 1.2,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const
const LOG = 'M5.2 19.75H42.8a3.2 3.2 0 0 1 3.2 3.2V29.05a3.2 3.2 0 0 1 -3.2 3.2H5.2a3.2 3.2 0 0 1 -3.2 -3.2V22.95a3.2 3.2 0 0 1 3.2 -3.2zM8.4 26a2.8 4.85 0 1 0 -5.6 0a2.8 4.85 0 1 0 5.6 0zM6.7 26a1.1 2 0 1 0 -2.2 0a1.1 2 0 1 0 2.2 0z'

export function FireIcon({ fire, id }: { fire: Fire; id: string }) {
  if (fire === 'gas')
    return (
      <svg {...icoProps}>
        <path fillRule="evenodd" d="M24.5 3.5C25.5 11 36 16.6 36 29a12 12 0 0 1-24 0c0-6.6 4.2-10.2 6.2-15.6 1.8 2 2.9 4.4 3 7 3-3 4.5-8.8 3.3-16.9zM24 38a4.6 4.6 0 0 1-4.6-4.6c0-3.2 2.8-4.8 4.6-8.4 1.8 3.6 4.6 5.2 4.6 8.4A4.6 4.6 0 0 1 24 38z" />
      </svg>
    )
  if (fire === 'electric')
    return (
      <svg {...icoProps}>
        <path strokeWidth={2.6} d="M28.5 4 11 27h11l-3 17 18.5-24.5H26.5z" />
      </svg>
    )
  if (fire === 'wood')
    return (
      <svg {...icoProps}>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff" />
          <rect x="0.5" y="18.25" width="47" height="15.5" rx="4.7" fill="#000" transform="rotate(-30 24 26)" />
        </mask>
        <g mask={`url(#${id})`}>
          <path fillRule="evenodd" stroke="none" transform="rotate(30 24 26)" d={LOG} />
        </g>
        <path fillRule="evenodd" stroke="none" transform="rotate(-30 24 26)" d={LOG} />
      </svg>
    )
  return (
    <svg {...icoProps}>
      <path d="M24 3c.9 5.2 8 8 8 12.4a8 8 0 0 1-16 0c0-4.2 2.8-6.2 4.4-9.6 1.2 1.4 1.8 2.8 1.8 4.4C23.9 8.4 24.4 6.2 24 3z" />
      <path d="M7 27h34c0 8.8-7.6 15-17 15S7 35.8 7 27z" />
    </svg>
  )
}

const IBack = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 12H5M12 5l-7 7 7 7" />
  </svg>
)
const IInfo = () => (
  <svg className="est-i" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)
const IBolt = () => (
  <svg className="est-bolt" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13.5 2 5 13.5h6L10 22l9-12h-6.2z" />
  </svg>
)

/* ------------------------------------------------------------------ */
/* The full-screen flow                                                */
/* ------------------------------------------------------------------ */

type Screen = 'install' | 'tier' | 'setting' | 'settingNew' | 'hearth' | 'chimney' | 'details' | 'done'
type Answers = {
  install?: 'install' | 'supply'
  tier?: Tier
  setting?: 'mediaWall' | 'surround' | 'fireOnly'
  settingNew?: 'new' | 'existing'
  hearth?: 'yes' | 'no' | 'notSure'
  chimney?: 'yes' | 'no' | 'notSure'
}
/** Progress per step of the design's six (the follow-up and the hearth sit in step 4). */
const PCT: Record<Screen, number> = { install: 34, tier: 50, setting: 66, settingNew: 66, hearth: 66, chimney: 82, details: 96, done: 100 }

/** The next screen after `screen`, given the fire and the answers so far (EstimatorFlow board). */
function nextScreen(screen: Screen, fire: Fire, a: Answers): Screen {
  const chimney = a.install === 'install' && (fire === 'gas' || fire === 'wood')
  const afterSetting: Screen = chimney ? 'chimney' : 'details'
  switch (screen) {
    case 'install':
      return 'tier'
    case 'tier':
      return fire === 'wood' ? 'hearth' : 'setting'
    case 'setting':
      return a.setting === 'mediaWall' || a.setting === 'surround' ? 'settingNew' : afterSetting
    case 'settingNew':
    case 'hearth':
      return afterSetting
    case 'chimney':
      return 'details'
    default:
      return 'done'
  }
}

const money = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`

type Choice = { value: string; label: string; text?: string }

function Options({ layout, choices, chosen, onPick, labelledBy }: { layout: 'two' | 'list' | 'three'; choices: Choice[]; chosen?: string; onPick: (v: string) => void; labelledBy: string }) {
  return (
    <div className={`est-opts ${layout}`} role="group" aria-labelledby={labelledBy}>
      {choices.map((c) => (
        <button key={c.value} type="button" className={chosen === c.value ? 'est-o on' : 'est-o'} aria-pressed={chosen === c.value} onClick={() => onPick(c.value)}>
          <span className="est-ot">
            <span className="est-t">{c.label}</span>
            {c.text ? <span className="est-s">{c.text}</span> : null}
          </span>
          <IArrow />
        </button>
      ))}
    </div>
  )
}

function Flow({ copy, form, fire, onClose, source, rating }: { copy: EstCopy; form: Form; fire: Fire; onClose: () => void; source: string; rating?: ReactNode }) {
  const [history, setHistory] = useState<Screen[]>(['install'])
  const [a, setA] = useState<Answers>({})
  const [details, setDetails] = useState({ firstName: '', phone: '', email: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const screen = history[history.length - 1]
  const dialogRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Each new screen: focus its question, so screen readers read it and Tab starts from there
  useLayoutEffect(() => {
    headingRef.current?.focus()
  }, [screen])

  const pick = (key: keyof Answers, value: string) => {
    const next = { ...a, [key]: value } as Answers
    setA(next)
    pushEvent('estimate_step', { step: key, answer: value, fire_type: fire })
    setHistory((h) => [...h, nextScreen(screen, fire, next)])
  }
  const back = () => {
    if (history.length <= 1) return onClose()
    setError(null)
    setHistory((h) => h.slice(0, -1))
  }

  // Keyboard: Esc closes, Tab stays inside the dialog
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement as HTMLElement | null
      const inside = active && dialogRef.current.contains(active)
      if (e.shiftKey && (!inside || active === first || active === headingRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (!inside || active === last)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const o = (x: Opt, value: string): Choice => ({ value, label: x.label, text: x.text })
  const fireLabel = copy.fires[fire]
  const label = {
    install: { install: copy.install.label, supply: copy.supplyOnly.label },
    tier: { essential: copy.essential.label, mid: copy.mid.label, statement: copy.statement.label },
    setting: { mediaWall: copy.mediaWall.label, surround: copy.surround.label, fireOnly: copy.fireOnly.label },
    yn: { yes: copy.yes, no: copy.no, notSure: copy.notSure },
  }
  const settingText = () => {
    if (!a.setting) return ''
    if (a.setting === 'mediaWall') return a.settingNew === 'existing' ? copy.existingMediaWall.label : copy.newMediaWall.label
    if (a.setting === 'surround') return a.settingNew === 'existing' ? copy.existingSurround.label : copy.newSurround.label
    return label.setting.fireOnly
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    // Every answer goes in as readable text, so the submission and the notification email read well
    const values: Record<string, string> = {
      fireType: fireLabel,
      install: a.install ? label.install[a.install] : '',
      tier: a.tier ? label.tier[a.tier] : '',
      setting: settingText(),
      hearth: a.hearth ? label.yn[a.hearth] : '',
      chimney: a.chimney ? label.yn[a.chimney] : '',
      firstName: details.firstName,
      phone: details.phone,
      email: details.email,
      page: source,
    }
    try {
      await submitForm(form, Object.fromEntries(Object.entries(values).filter(([, v]) => v)))
      pushEvent('estimate_complete', { form_name: form.title, fire_type: fire, install: a.install, tier: a.tier, setting: a.setting, chimney: a.chimney, hearth: a.hearth })
      setHistory((h) => [...h, 'done'])
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : copy.errorText)
    } finally {
      setBusy(false)
    }
  }

  const price = copy.showPrices && a.tier ? copy.prices.find((p) => p.fire === fire && p.tier === a.tier) : undefined
  const q = (text: string, sub?: string) => (
    <>
      <h2 className="est-q" id="est-q" ref={headingRef} tabIndex={-1}>
        {text}
      </h2>
      {sub ? <p className="est-sub">{sub}</p> : null}
    </>
  )

  let body: ReactNode = null
  if (screen === 'install')
    body = (
      <>
        {q(copy.installQuestion)}
        <Options layout="two" labelledBy="est-q" chosen={a.install} onPick={(v) => pick('install', v)} choices={[o(copy.install, 'install'), o(copy.supplyOnly, 'supply')]} />
      </>
    )
  else if (screen === 'tier')
    body = (
      <>
        {q(copy.tierQuestion, copy.tierText)}
        <Options layout="list" labelledBy="est-q" chosen={a.tier} onPick={(v) => pick('tier', v)} choices={[o(copy.essential, 'essential'), o(copy.mid, 'mid'), o(copy.statement, 'statement')]} />
      </>
    )
  else if (screen === 'setting')
    body = (
      <>
        {q(copy.settingQuestion)}
        <Options
          layout="list"
          labelledBy="est-q"
          chosen={a.setting}
          onPick={(v) => pick('setting', v)}
          choices={[o(copy.mediaWall, 'mediaWall'), o(copy.surround, 'surround'), o(copy.fireOnly, 'fireOnly')]}
        />
      </>
    )
  else if (screen === 'settingNew') {
    const wall = a.setting === 'mediaWall'
    body = (
      <>
        {q(copy.newOrExistingQuestion)}
        <Options
          layout="two"
          labelledBy="est-q"
          chosen={a.settingNew}
          onPick={(v) => pick('settingNew', v)}
          choices={wall ? [o(copy.newMediaWall, 'new'), o(copy.existingMediaWall, 'existing')] : [o(copy.newSurround, 'new'), o(copy.existingSurround, 'existing')]}
        />
      </>
    )
  } else if (screen === 'hearth' || screen === 'chimney') {
    const key = screen
    const note = screen === 'chimney' ? (fire === 'gas' ? copy.gasNote : copy.woodNote) : ''
    body = (
      <>
        {q(screen === 'hearth' ? copy.hearthQuestion : copy.chimneyQuestion, screen === 'hearth' ? copy.hearthText : undefined)}
        <Options
          layout="three"
          labelledBy="est-q"
          chosen={a[key]}
          onPick={(v) => pick(key, v)}
          choices={[
            { value: 'yes', label: copy.yes },
            { value: 'no', label: copy.no },
            { value: 'notSure', label: copy.notSure },
          ]}
        />
        {note ? (
          <p className="est-n">
            <IInfo />
            <span>{note}</span>
          </p>
        ) : null}
      </>
    )
  } else if (screen === 'details')
    body = (
      <>
        {q(copy.detailsQuestion)}
        <form className="est-form" onSubmit={onSubmit}>
          <input className="est-in" type="text" name="firstName" autoComplete="given-name" placeholder={copy.firstNameLabel} aria-label={copy.firstNameLabel} required value={details.firstName} onChange={(e) => setDetails((d) => ({ ...d, firstName: e.target.value }))} />
          <input className="est-in" type="tel" name="phone" autoComplete="tel" placeholder={copy.phoneLabel} aria-label={copy.phoneLabel} required value={details.phone} onChange={(e) => setDetails((d) => ({ ...d, phone: e.target.value }))} />
          <input className="est-in" type="email" name="email" autoComplete="email" placeholder={copy.emailLabel} aria-label={copy.emailLabel} required value={details.email} onChange={(e) => setDetails((d) => ({ ...d, email: e.target.value }))} />
          <button type="submit" className="est-go" disabled={busy}>
            {copy.submitLabel} <IArrow />
          </button>
          {error ? (
            <p className="est-err" role="alert">
              {error}
            </p>
          ) : null}
        </form>
      </>
    )
  else
    body = (
      <div className="est-done">
        <p className="est-k">{copy.doneEyebrow}</p>
        {price ? (
          <>
            <h2 className="est-big" id="est-q" ref={headingRef} tabIndex={-1}>
              {money(price.low)} – {money(price.high)}
            </h2>
            <p className="est-sub">{copy.priceLabel}</p>
          </>
        ) : (
          <>
            <h2 className="est-q" id="est-q" ref={headingRef} tabIndex={-1}>
              {copy.doneTitle}
            </h2>
            <p className="est-sub">{copy.doneText}</p>
          </>
        )}
        <div className="est-act">
          {copy.phone ? (
            <a className="est-b est-b1" href={copy.tel}>
              <span className="est-bt">
                <IBolt />
                {copy.callTitle}
              </span>
              <span className="est-bs">
                {copy.callText} {copy.phone}
              </span>
            </a>
          ) : null}
          {copy.bookUrl ? (
            <a className="est-b est-b2" href={copy.bookUrl}>
              <span className="est-bt">{copy.bookTitle}</span>
              <span className="est-bs">{copy.bookText}</span>
            </a>
          ) : null}
          {rating ? <div className="est-gr">{rating}</div> : null}
        </div>
        {price && copy.priceNote ? <p className="est-pn">{copy.priceNote}</p> : null}
      </div>
    )

  return (
    <div className="est" ref={dialogRef} role="dialog" aria-modal="true" aria-label={copy.dialogLabel}>
      <div className="est-bar" aria-hidden="true">
        <span style={{ width: `${PCT[screen]}%` }} />
      </div>
      <div className="est-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="est-logo" src={copy.logo} alt={copy.siteName} />
        <button type="button" className="est-x" onClick={onClose}>
          {copy.closeLabel} <IClose />
        </button>
      </div>
      <div className={`est-main est-${screen}`} aria-live="off">
        {body}
      </div>
      {screen !== 'done' ? (
        <div className="est-foot">
          <button type="button" className="est-back" onClick={back}>
            <IBack /> {copy.backLabel}
          </button>
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Entry point: the fire-type tiles                                    */
/* ------------------------------------------------------------------ */

/**
 * The online estimate's first question as four tiles. Choosing a tile is the first answer and
 * opens the full-screen flow at question 2. `variant` picks the markup of the home/service hero
 * card ("card") or the dark estimate band ("band"); `rating` is shown under the tiles.
 */
export function EstimateTiles({
  copy,
  form,
  variant,
  rating,
  idPrefix,
  className,
  style,
}: {
  copy: EstCopy
  form: Form
  variant: 'card' | 'band'
  rating?: ReactNode
  idPrefix: string
  className?: string
  style?: CSSProperties
}) {
  const [fire, setFire] = useState<Fire | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const [source, setSource] = useState('')

  const open = (f: Fire, el: HTMLButtonElement) => {
    opener.current = el
    setSource(window.location.pathname)
    setFire(f)
    pushEvent('estimate_start', { fire_type: f, placement: variant === 'card' ? 'hero' : 'band', form_name: form.title })
  }
  const close = useCallback(() => {
    setFire(null)
    // Back to the tile that opened the flow
    window.requestAnimationFrame(() => opener.current?.focus())
  }, [])

  // Lock the page behind the dialog
  useEffect(() => {
    if (!fire) return
    const html = document.documentElement
    const prev = [html.style.overflow, document.body.style.overflow]
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prev[0]
      document.body.style.overflow = prev[1]
    }
  }, [fire])

  const qid = `${idPrefix}-q`
  const tiles = (
    <div className={variant === 'card' ? 'hm-grid hm-three' : 'hm-grid ib3-opts'} role="group" aria-labelledby={qid}>
      {FIRES.map((f) => (
        <button key={f} type="button" className={fire === f ? 'hm-opt on' : 'hm-opt'} aria-haspopup="dialog" onClick={(e) => open(f, e.currentTarget)}>
          <FireIcon fire={f} id={`${idPrefix}-${f}-m`} />
          <span>{copy.fires[f]}</span>
        </button>
      ))}
    </div>
  )
  // Only after a click, so always in the browser
  const dialog = fire ? createPortal(<Flow copy={copy} form={form} fire={fire} onClose={close} source={source} rating={rating} />, document.body) : null

  if (variant === 'band')
    return (
      <div className={['ib3', className].filter(Boolean).join(' ')} style={style}>
        <div className="ib3-l">
          <div>
            <p className="ib3-t">{copy.cardTitle}</p>
            <div className="hm-bar ib3-bar" aria-hidden="true">
              <span style={{ width: '17%' }} />
            </div>
          </div>
        </div>
        <div className="ib3-r">
          <p className="ib3-q" id={qid}>
            {copy.typeQuestion}
          </p>
          <div className="ib3-body">
            {tiles}
            {rating ? <div className="ib3-act">{rating}</div> : null}
          </div>
        </div>
        {dialog}
      </div>
    )
  return (
    <div className={['qf3 hm', className].filter(Boolean).join(' ')} style={style}>
      <div className="hm-hd">
        <p className="hm-t">{copy.cardTitle}</p>
      </div>
      <div className="hm-prog" aria-hidden="true">
        {/* Question 1 of 6 */}
        <div className="hm-bar">
          <span style={{ width: '17%' }} />
        </div>
      </div>
      <p className="hm-q" id={qid}>
        {copy.typeQuestion}
      </p>
      {tiles}
      {rating}
      {dialog}
    </div>
  )
}
