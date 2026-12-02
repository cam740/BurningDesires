import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Enquiry notifications (audit C3).
 *
 * - Site settings → "Enquiry notification email": set to the Settings contact email when empty.
 * - Every form-builder form without any email gets one notification email: To = that address
 *   (a literal value, editable per form under Forms → Emails), subject "New enquiry: <form title>",
 *   and a body listing every submitted field ({{*:table}}). Forms that already have emails are left as
 *   they are, so the migration can run again safely.
 *
 * Emails are sent through Resend when RESEND_API_KEY is set (see payload.config.ts and the README).
 */

type Json = Record<string, unknown>

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const para = (t: string) => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, children: [text(t)] })
const message = (title: string) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [para(`A new enquiry was sent from the website form "${title}":`), para('{{*:table}}'), para('Reply to this email to answer the customer directly (when they gave an email address).')],
  },
})

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[enquiry emails] ${msg}` })

  const settings = (await payload.findGlobal({ slug: 'settings', depth: 0, req })) as unknown as Json
  const to = ((settings.enquiryEmail as string) || (settings.email as string) || '').trim()
  if (!settings.enquiryEmail && to) {
    await payload.updateGlobal({ slug: 'settings', data: { enquiryEmail: to } as never, req, context })
    log(`settings enquiry email ${to}`)
  }
  if (!to) {
    log('no contact email in Site settings: forms left without notification emails')
    return
  }

  const forms = await payload.find({ collection: 'forms', limit: 100, depth: 0, pagination: false, req })
  for (const form of forms.docs) {
    if (form.emails?.length) {
      log(`${form.title}: already has ${form.emails.length} email(s), left alone`)
      continue
    }
    await payload.update({
      collection: 'forms',
      id: form.id,
      data: { emails: [{ emailTo: to, subject: `New enquiry: ${form.title}`, message: message(form.title) }] } as never,
      req,
      context,
    })
    log(`${form.title}: notification to ${to}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content migration: remove the emails in Forms → Emails if needed.
}
