'use client'

import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from 'react'

import type { Form } from '@/payload-types'

import { pushEvent } from '@/components/tracking/track'

import { IArrow, ICheck } from './icons'

type Field = NonNullable<Form['fields']>[number]
type Opt = { label: string; value: string }

const byName = (form: Form, name: string) => (form.fields || []).find((f) => 'name' in f && f.name === name) as
  | (Field & { name: string; label?: string | null; options?: Opt[]; placeholder?: string | null; defaultValue?: string | null; required?: boolean | null })
  | undefined

/** Posts a form-builder submission and records `form_submit` in the dataLayer. */
export async function submitForm(form: Form, values: Record<string, string>) {
  const submissionData = Object.entries(values)
    .filter(([field]) => byName(form, field))
    .map(([field, value]) => ({ field, value }))
  const res = await fetch('/api/form-submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ form: form.id, submissionData }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.errors?.[0]?.message || 'Something went wrong. Please call us instead.')
  pushEvent('form_submit', { form_name: form.title, form_id: form.id })
}

function Done({ form, again, againLabel, focusRef }: { form: Form; again: () => void; againLabel: string; focusRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="ok" role="status" ref={focusRef} tabIndex={-1}>
      <span className="okic">
        <ICheck />
      </span>
      <div className="ok-msg">
        {form.confirmationMessage ? <LexicalRichText data={form.confirmationMessage as SerializedEditorState} disableContainer /> : null}
        <button className="linkbtn" type="button" onClick={again}>
          {againLabel}
        </button>
      </div>
    </div>
  )
}

export type HmcCopy = {
  title: string
  step2Title: string
  step3Title: string
  nextLabel: string
  backLabel: string
  callLabel: string
  sendAnotherLabel: string
  lastStepLabel: string
  doneLabel: string
  ofLabel: string
  firstStep: 'dropdown' | 'tiles'
  tiles: Record<string, string>
}

/** The design's three-step "Help me choose" panel, posting to a form-builder form. */
export function HelpMeChoose({ form, copy, className = 'qf3 hm', children }: { form: Form; copy: HmcCopy; className?: string; children?: React.ReactNode }) {
  const [step, setStep] = useState(1)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const nextDefault = byName(form, 'nextStep')?.defaultValue || ''
  const [v, setV] = useState<Record<string, string>>({ nextStep: nextDefault })
  const set = (k: string, val: string) => setV((s) => ({ ...s, [k]: val }))
  const fuel = byName(form, 'fuel')
  const chimney = byName(form, 'chimney')
  const budget = byName(form, 'budget')
  const nextStep = byName(form, 'nextStep')
  const inputs = ['firstName', 'phone', 'postcode', 'email'].map((n) => byName(form, n)).filter(Boolean)
  const cls = { firstName: 'q1', phone: 'q3', postcode: 'q4', email: 'q2' } as Record<string, string>
  const type = { phone: 'tel', email: 'email' } as Record<string, string>
  const auto = { firstName: 'given-name', phone: 'tel', postcode: 'postal-code', email: 'email' } as Record<string, string>
  const label = sent ? copy.doneLabel : step === 3 ? copy.lastStepLabel : `${step} ${copy.ofLabel} 3`
  const pct = sent ? '100%' : ({ 1: '33.4%', 2: '66.7%', 3: '100%' } as Record<number, string>)[step]
  const chips = (f: typeof chimney, two?: boolean) =>
    f ? (
      <>
        <p className="hm-l" id={`hm-l-${f.name}`}>
          {f.label}
        </p>
        <div className={two ? 'hm-chips hm-two' : 'hm-chips'} role="group" aria-labelledby={`hm-l-${f.name}`}>
          {(f.options || []).map((o) => (
            <button key={o.value} type="button" className={v[f.name] === o.value ? 'hm-chip on' : 'hm-chip'} aria-pressed={v[f.name] === o.value} onClick={() => set(f.name, o.value)}>
              {o.label}
            </button>
          ))}
        </div>
      </>
    ) : null
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await submitForm(form, v)
      pushEvent('help_me_choose_complete', { form_name: form.title, fuel: v.fuel, chimney: v.chimney, budget: v.budget, next_step: v.nextStep })
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }
  // On each step change, move focus to the new step's question (screen readers also hear the
  // "2 of 3" status through the live region)
  const qRef = useRef<HTMLParagraphElement>(null)
  const shown = useRef(`${step}:${sent}`)
  useEffect(() => {
    const now = `${step}:${sent}`
    if (shown.current === now) return // first render (and React's dev double-run): leave focus alone
    shown.current = now
    qRef.current?.focus()
  }, [step, sent])
  const reset = () => {
    setSent(false)
    setStep(1)
    setV({ nextStep: nextDefault })
  }
  return (
    <div className={className}>
      <div className="hm-hd">
        <p className="hm-t">{copy.title}</p>
        {/* The design drops the visible "1 of 3"; screen readers still hear it */}
        <p className="hm-s sr-only" aria-live="polite" aria-atomic="true">
          {label}
        </p>
      </div>
      <div className="hm-bar" aria-hidden="true">
        <span style={{ width: pct }} />
      </div>
      {!sent && step === 1 && fuel ? (
        <>
          <p className="hm-q" id="hm-q1" ref={qRef} tabIndex={-1}>
            {fuel.label}
          </p>
          {copy.firstStep === 'tiles' ? (
            <div className="hm-grid" role="group" aria-labelledby="hm-q1">
              {(fuel.options || []).map((o, i, all) => {
                const last = i === all.length - 1 && !copy.tiles[o.value]
                return (
                  <button
                    key={o.value}
                    type="button"
                    className={`hm-opt${last ? ' ns' : ''}${v.fuel === o.value ? ' on' : ''}`}
                    aria-pressed={v.fuel === o.value}
                    onClick={() => set('fuel', o.value)}
                  >
                    {copy.tiles[o.value] ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={copy.tiles[o.value]} alt="" />
                        <span>{o.label}</span>
                      </>
                    ) : (
                      o.label
                    )}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="hm-selw">
              <select className="hm-sel" aria-labelledby="hm-q1" value={v.fuel || ''} onChange={(e) => set('fuel', e.target.value)}>
                <option value="">{fuel.placeholder || ''}</option>
                {(fuel.options || []).map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          <button className={`btn hm-next${v.fuel ? '' : ' dis'}`} type="button" aria-disabled={!v.fuel} onClick={() => v.fuel && setStep(2)}>
            {copy.nextLabel} <IArrow />
          </button>
        </>
      ) : null}
      {!sent && step === 2 ? (
        <>
          <p className="hm-q" ref={qRef} tabIndex={-1}>
            {copy.step2Title}
          </p>
          {chips(chimney)}
          {chips(budget)}
          <button className={`btn hm-next${v.chimney && v.budget ? '' : ' dis'}`} type="button" aria-disabled={!(v.chimney && v.budget)} onClick={() => v.chimney && v.budget && setStep(3)}>
            {copy.nextLabel} <IArrow />
          </button>
          <button className="hm-back" type="button" onClick={() => setStep(1)}>
            {copy.backLabel}
          </button>
        </>
      ) : null}
      {!sent && step === 3 ? (
        <>
          <p className="hm-q" ref={qRef} tabIndex={-1}>
            {copy.step3Title}
          </p>
          <form onSubmit={onSubmit}>
            {inputs.map((f) => (
              <input
                key={f!.name}
                className={cls[f!.name]}
                type={type[f!.name] || 'text'}
                autoComplete={auto[f!.name]}
                placeholder={f!.placeholder || f!.label || ''}
                aria-label={f!.label || f!.name}
                required={Boolean(f!.required)}
                value={v[f!.name] || ''}
                onChange={(e) => set(f!.name, e.target.value)}
              />
            ))}
            {chips(nextStep, true)}
            <button className="btn" type="submit" disabled={busy}>
              {form.submitButtonLabel} <IArrow />
            </button>
            {error ? (
              <p role="alert" className="hm-err">
                {error}
              </p>
            ) : null}
          </form>
          <button className="hm-back" type="button" onClick={() => setStep(2)}>
            {copy.backLabel}
          </button>
        </>
      ) : null}
      {sent ? <Done form={form} again={reset} againLabel={copy.sendAnotherLabel} focusRef={qRef as unknown as React.Ref<HTMLDivElement>} /> : null}
      {children}
    </div>
  )
}

/** The dark panel's two-field quote form ("Request a price" / "Call …"). */
export function QuoteForm({
  form,
  callLabel,
  phone,
  tel,
  note,
  againLabel,
  style,
}: {
  form: Form
  callLabel: string
  phone?: string | null
  tel: string
  note?: string | null
  againLabel: string
  style?: CSSProperties
}) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [v, setV] = useState<Record<string, string>>({})
  const fields = (form.fields || []).filter((f) => 'name' in f && f.name) as (Field & { name: string; label?: string | null; required?: boolean | null })[]
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await submitForm(form, v)
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="cta-form" style={style}>
      {!sent ? (
        <form onSubmit={onSubmit}>
          <div className="qf-grid">
            {fields.map((f) => {
              // Email and message fields span both columns once the form has more than two fields
              const wide = fields.length > 2 && (f.blockType === 'textarea' || f.blockType === 'email' || (f as { width?: number | null }).width === 100)
              const common = {
                id: `c-${f.name}`,
                required: Boolean(f.required),
                value: v[f.name] || '',
              }
              return (
                <div className={wide ? 'fld fld-wide' : 'fld'} key={f.name}>
                  <label htmlFor={`c-${f.name}`}>{f.label}</label>
                  {f.blockType === 'textarea' ? (
                    <textarea {...common} rows={3} onChange={(e) => setV((s) => ({ ...s, [f.name]: e.target.value }))} />
                  ) : (
                    <input
                      {...common}
                      type={/phone/i.test(f.name) ? 'tel' : f.blockType === 'email' ? 'email' : 'text'}
                      autoComplete={/phone/i.test(f.name) ? 'tel' : /first/i.test(f.name) ? 'given-name' : f.blockType === 'email' ? 'email' : undefined}
                      onChange={(e) => setV((s) => ({ ...s, [f.name]: e.target.value }))}
                    />
                  )}
                </div>
              )
            })}
          </div>
          <div className="btns">
            <button className="btn" type="submit" disabled={busy}>
              {form.submitButtonLabel}
            </button>
            {phone ? (
              <a className="btn-out" href={tel}>
                {callLabel} {phone}
              </a>
            ) : null}
          </div>
          {error ? (
            <p role="alert" className="hm-err">
              {error}
            </p>
          ) : null}
        </form>
      ) : (
        <Done form={form} again={() => setSent(false)} againLabel={againLabel} />
      )}
      {note ? <p className="cta-note">{note}</p> : null}
    </div>
  )
}
