'use client'

import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { useRouter } from 'next/navigation'
import { type FormEvent, type ReactNode, useState } from 'react'

import { ArrowRight, Mail, Phone } from '@/components/Icons'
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
}

type FormField = NonNullable<Form['fields']>[number]

const User = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden className={p.className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
  </svg>
)

/** Renders a Payload form-builder form and posts to /api/form-submissions. */
export function FormRenderer({ form, variant = 'contact', privacyUrl = '/privacy-policy', afterSubmit, className }: Props) {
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
      <div className={cn('border border-[#ded9d5] bg-[#f7f2ed] p-6 text-black font-sans text-sm', className)}>
        {form.confirmationMessage ? (
          <LexicalRichText data={form.confirmationMessage as SerializedEditorState} className="rt !text-black" />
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
      <label htmlFor={id} className={appt ? 'block text-[16px] font-serif text-black mb-1' : 'block text-[13px] md:text-[14px] font-serif font-medium text-black mb-2 uppercase'}>
        {f.label}
        {'required' in f && f.required ? <span className={appt ? 'text-red-500' : 'text-black ml-1'}>*</span> : null}
      </label>
    ) : null

  const inputClass = appt
    ? 'w-full pl-12 pr-4 py-3 border border-gray-300 text-[16px] font-sans text-black placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white'
    : 'w-full px-4 py-3 border border-[#ded9d5] bg-white text-black font-sans text-[13px] md:text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors'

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
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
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
      <div className={cn('grid grid-cols-1 md:grid-cols-2 mb-6', appt ? 'gap-6' : 'gap-4 md:gap-6')}>{inputs.map(renderInput)}</div>
      {checkboxes.map((f, i) => {
        const name = 'name' in f ? f.name : `c${i}`
        const text = 'label' in f ? f.label || '' : ''
        const parts = text.split(/(Privacy Policy)/)
        return (
          <div key={name} className="mb-6">
            <label className="flex items-start gap-3 text-[13px] md:text-[14px] font-sans text-[#4A4A4A]">
              <input type="checkbox" name={name} required={'required' in f ? Boolean(f.required) : false} className="mt-1 h-4 w-4 border border-[#ded9d5] accent-black" />
              <span>
                {parts.map((p, j) =>
                  p === 'Privacy Policy' ? (
                    <a key={j} href={privacyUrl} className="underline hover:no-underline text-black">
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
            className="w-full bg-black text-white py-4 px-8 text-[16px] font-serif hover:bg-gray-800 transition-colors flex items-center justify-center gap-3 group disabled:opacity-50"
          >
            <span>{status === 'loading' ? 'Sending…' : form.submitButtonLabel || 'Submit'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          {afterSubmit}
        </div>
      ) : (
        <div className="flex justify-center md:justify-start">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="flex items-center justify-between px-8 py-3 bg-black text-white font-serif font-bold text-sm uppercase hover:bg-[#333] transition-colors disabled:opacity-50"
          >
            <span>{status === 'loading' ? 'Sending…' : form.submitButtonLabel || 'Submit'}</span>
            <ArrowRight className="w-4 h-4 ml-4" />
          </button>
        </div>
      )}
      {error ? <p className="mt-4 text-sm font-bold text-red-600">{error}</p> : null}
    </form>
  )
}
