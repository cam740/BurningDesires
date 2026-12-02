'use client'

import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { useRouter } from 'next/navigation'
import { type FormEvent, type ReactNode, useState } from 'react'

import { ArrowRight, Mail, Phone } from '@/components/Icons'
import { pushEvent } from '@/components/tracking/track'
import type { Form } from '@/payload-types'
import { cn } from '@/lib/utils'

type Props = {
  form: Form
  /** "contact": two-column grid with uppercase labels. "appointment": stacked with icons and a wide button. */
  variant?: 'contact' | 'appointment'
  privacyUrl?: string
  /** Rendered under the submit button (e.g. the trust bar). */
  afterSubmit?: ReactNode
  className?: string
  /** Light labels for forms on the dark panel. */
  dark?: boolean
}

type FormField = NonNullable<Form['fields']>[number]

const User = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden className={p.className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
  </svg>
)

/** Renders a Payload form-builder form and posts to /api/form-submissions. */
export function FormRenderer({ form, variant = 'contact', privacyUrl = '/privacy-policy', afterSubmit, className, dark }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get('website')) return // honeypot
    setStatus('loading')
    setError(null)
    const submissionData = (form.fields || [])
      .filter((f) => 'name' in f && f.name)
      .map((f) => {
        const name = (f as { name: string }).name
        const v = fd.get(name)
        return { field: name, value: f.blockType === 'checkbox' ? (v ? 'Yes' : 'No') : String(v ?? '') }
      })
    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form.id, submissionData }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.errors?.[0]?.message || 'Something went wrong')
      pushEvent('form_submit', { form_name: form.title, form_id: form.id })
      if (form.confirmationType === 'redirect' && form.redirect?.url) {
        router.push(form.redirect.url)
        return
      }
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please call us instead.')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className={cn('flex gap-4 border border-line-2 bg-white p-5 text-[15px] text-body', className)}>
        <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-ink text-gold">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {form.confirmationMessage ? (
          <LexicalRichText data={form.confirmationMessage as SerializedEditorState} className="rt" />
        ) : (
          <p className="mb-0">Thank you – we will be in touch shortly.</p>
        )}
      </div>
    )
  }

  const appt = variant === 'appointment'
  const fields = form.fields || []
  const checkboxes = fields.filter((f) => f.blockType === 'checkbox')
  const inputs = fields.filter((f) => f.blockType !== 'checkbox')

  const label = (f: FormField, id: string) =>
    'label' in f && f.label ? (
      <label htmlFor={id} className={cn('mb-[6px] block text-[14px] font-bold leading-[22px]', dark ? 'text-white' : 'text-ink')}>
        {f.label}
        {'required' in f && f.required ? <span className={cn('ml-1', dark ? 'text-sand' : 'text-bronze')}>*</span> : null}
      </label>
    ) : null

  const inputClass = cn(
    'w-full min-h-[50px] border border-input bg-white py-[10px] text-[16px] text-ink placeholder:text-muted/80 focus:border-ink focus:outline-[3px] focus:outline-offset-1 focus:outline-gold',
    appt ? 'pl-12 pr-4' : 'px-[14px]',
  )

  const renderInput = (f: FormField, i: number) => {
    const name = 'name' in f ? f.name : `f${i}`
    const id = `${form.id}-${name}`
    const placeholder = 'placeholder' in f ? ((f as { placeholder?: string | null }).placeholder ?? undefined) : undefined
    const common = { id, name, required: 'required' in f ? Boolean(f.required) : false, placeholder, className: inputClass }
    const lower = name.toLowerCase()
    const type = f.blockType === 'email' ? 'email' : lower.includes('phone') ? 'tel' : f.blockType === 'number' ? 'number' : 'text'
    if (f.blockType === 'message') {
      return f.message ? <LexicalRichText key={i} data={f.message as SerializedEditorState} className="rt md:col-span-2" /> : null
    }
    const control =
      f.blockType === 'textarea' ? (
        <textarea {...common} rows={4} className={cn(inputClass, appt && '!pl-4')} />
      ) : f.blockType === 'select' ? (
        <select {...common} defaultValue="" className={cn(inputClass, appt && '!pl-4')}>
          <option value="" disabled>
            {placeholder || f.label || 'Select…'}
          </option>
          {(f.options || []).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={type} />
      )
    return (
      <div key={i} className={cn(f.blockType === 'textarea' && 'md:col-span-2', appt && i === 0 && 'md:col-span-2')}>
        {label(f, id)}
        {appt && f.blockType !== 'textarea' && f.blockType !== 'select' ? (
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
              {type === 'email' ? <Mail className="w-5 h-5" /> : type === 'tel' ? <Phone className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>
            {control}
          </div>
        ) : (
          control
        )}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={cn(appt && 'max-w-[800px] mx-auto', className)}>
      <div className={cn('mb-6 grid grid-cols-1 md:grid-cols-2', appt ? 'gap-5' : 'gap-x-[14px] gap-y-4')}>{inputs.map(renderInput)}</div>
      {checkboxes.map((f, i) => {
        const name = 'name' in f ? f.name : `c${i}`
        const text = 'label' in f ? f.label || '' : ''
        const parts = text.split(/(Privacy Policy)/)
        return (
          <div key={name} className="mb-6">
            <label className={cn('flex items-start gap-3 text-[14px]', dark ? 'text-on-dark' : 'text-body')}>
              <input type="checkbox" name={name} required={'required' in f ? Boolean(f.required) : false} className="mt-1 h-4 w-4 flex-none accent-[var(--color-bronze)]" />
              <span>
                {parts.map((p, j) =>
                  p === 'Privacy Policy' ? (
                    <a key={j} href={privacyUrl} className={cn('font-bold underline underline-offset-[3px]', dark ? 'text-white' : 'text-bronze')}>
                      {p}
                    </a>
                  ) : (
                    p
                  ),
                )}
              </span>
            </label>
          </div>
        )
      })}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {appt ? (
        <div className="pt-6">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="u-btn group w-full disabled:opacity-50"
          >
            <span>{status === 'loading' ? 'Sending…' : form.submitButtonLabel || 'Submit'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          {afterSubmit}
        </div>
      ) : (
        <div className="flex">
          <button
            type="submit"
            disabled={status === 'loading'}
            className={cn(dark ? 'u-btn-sand' : 'u-btn', 'w-full justify-between sm:w-auto sm:min-w-[268px] disabled:opacity-50')}
          >
            <span>{status === 'loading' ? 'Sending…' : form.submitButtonLabel || 'Submit'}</span>
            <ArrowRight className="w-4 h-4 ml-4" />
          </button>
        </div>
      )}
      {error ? (
        <p role="alert" className={cn('mt-4 text-sm font-bold', dark ? 'text-[#ffb4a8]' : 'text-[#b3261e]')}>
          {error}
        </p>
      ) : null}
    </form>
  )
}
