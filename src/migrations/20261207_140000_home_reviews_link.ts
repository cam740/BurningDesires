import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Home page (design v2, HomeOriginal board): the reviews section has no "Read all reviews on Google"
 * link; its only link is "See examples of our work" under the cards. The link is switched off on the
 * home page's reviews block (the one with the eyebrow line). It stays an editable checkbox, and other
 * pages keep theirs. Runs again safely: nothing is saved when the link is already off.
 */

type Json = Record<string, unknown>

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[home reviews link] ${msg}` })
  const found = await payload.find({ collection: 'pages', where: { path: { equals: '/' } }, limit: 1, depth: 0, draft: true, req })
  const home = found.docs[0] as unknown as (Json & { id: number; layout?: Json[] }) | undefined
  if (!home?.layout?.length) return log('home page not found')
  let changed = false
  const layout = home.layout.map((b) => {
    if (b.blockType === 'dReviews' && b.eyebrow && b.showAllLink !== false) {
      changed = true
      return { ...b, showAllLink: false }
    }
    return b
  })
  if (!changed) return log('up to date')
  await payload.update({ collection: 'pages', id: home.id, data: { layout, _status: (home._status as string) || 'published' } as never, req, context })
  log('"Read all reviews on Google" link switched off on the home page reviews')
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info({ msg: '[home reviews link] not reverted automatically (tick the box on the home page reviews block)' })
}
