import type { Estimator, Form, Media } from '@/payload-types'

import { getGlobals } from '@/lib/payload'
import { media as asMedia, mediaUrl } from '@/lib/utils'

import { type EstCopy, EstimateTiles, type Fire } from './Estimator'
import { telOf } from './ui'

const s = (v: string | null | undefined, d = '') => (v == null ? d : v)
const opt = (o: { label?: string | null; text?: string | null } | null | undefined) => ({ label: s(o?.label), text: s(o?.text) })

/** Visitor-facing copy for the estimator, from the "Online estimate" global and Site settings. */
export async function estimatorCopy(): Promise<{ copy: EstCopy; form: Form } | null> {
  const { estimator: e, settings } = await getGlobals()
  const form = e.form && typeof e.form === 'object' ? (e.form as Form) : null
  if (!form) return null
  const logo = asMedia(settings.logo) as Media | null
  const prices = (e.prices || [])
    .filter((p): p is NonNullable<Estimator['prices']>[number] & { fire: Fire } => Boolean(p.fire && p.tier && p.low != null && p.high != null))
    .map((p) => ({ fire: p.fire, tier: p.tier, low: p.low, high: p.high }))
  const copy: EstCopy = {
    cardTitle: s(e.cardTitle),
    typeQuestion: s(e.typeQuestion),
    fires: { gas: s(e.fires?.gas, 'Gas'), electric: s(e.fires?.electric, 'Electric'), wood: s(e.fires?.wood, 'Log burner'), bio: s(e.fires?.bio, 'Bio-ethanol') },
    installQuestion: s(e.installQuestion),
    install: opt(e.install),
    supplyOnly: opt(e.supplyOnly),
    tierQuestion: s(e.tierQuestion),
    tierText: s(e.tierText),
    essential: opt(e.essential),
    mid: opt(e.mid),
    statement: opt(e.statement),
    settingQuestion: s(e.settingQuestion),
    mediaWall: opt(e.mediaWall),
    surround: opt(e.surround),
    fireOnly: opt(e.fireOnly),
    newOrExistingQuestion: s(e.newOrExistingQuestion),
    newMediaWall: opt(e.newMediaWall),
    existingMediaWall: opt(e.existingMediaWall),
    newSurround: opt(e.newSurround),
    existingSurround: opt(e.existingSurround),
    hearthQuestion: s(e.hearthQuestion),
    hearthText: s(e.hearthText),
    chimneyQuestion: s(e.chimneyQuestion),
    yes: s(e.yes, 'Yes'),
    no: s(e.no, 'No'),
    notSure: s(e.notSure, 'Not sure'),
    gasNote: s(e.gasNote),
    woodNote: s(e.woodNote),
    detailsQuestion: s(e.detailsQuestion),
    firstNameLabel: s(e.firstNameLabel, 'First name'),
    phoneLabel: s(e.phoneLabel, 'Phone number'),
    emailLabel: s(e.emailLabel, 'Email address'),
    submitLabel: s(e.submitLabel, 'Send'),
    errorText: s(e.errorText),
    doneEyebrow: s(e.doneEyebrow),
    doneTitle: s(e.doneTitle),
    doneText: s(e.doneText),
    callTitle: s(e.callTitle),
    callText: s(e.callText),
    bookTitle: s(e.bookTitle),
    bookText: s(e.bookText),
    bookUrl: s(e.bookUrl),
    backLabel: s(e.backLabel, 'Back'),
    closeLabel: s(e.closeLabel, 'Close'),
    dialogLabel: s(e.dialogLabel, 'Online estimate'),
    showPrices: Boolean(e.showPrices),
    priceLabel: s(e.priceLabel),
    priceNote: s(e.priceNote),
    prices,
    logo: logo?.url ? mediaUrl(logo.url) : '/theme/logo-scrolled.svg',
    siteName: s(settings.siteName, 'Burning Desires'),
    phone: settings.phone || null,
    tel: telOf(settings.phone),
  }
  return { copy, form }
}

/**
 * The estimator's fire-type tiles: the hero card ("card") or the estimate band ("band").
 * Renders nothing until the "Online estimate" global has a form.
 */
export async function EstimateEntry({
  variant,
  idPrefix,
  rating,
  className,
  style,
}: {
  variant: 'card' | 'band'
  idPrefix: string
  rating?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const data = await estimatorCopy()
  if (!data) return null
  return <EstimateTiles copy={data.copy} form={data.form} variant={variant} idPrefix={idPrefix} rating={rating} className={className} style={style} />
}
