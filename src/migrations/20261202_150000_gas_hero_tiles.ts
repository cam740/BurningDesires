import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/** /gas-fires: the hero's Help me choose panel starts with the image tiles, as in the design. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: 'gas-fires' } }, limit: 1, depth: 0, req })
  const doc = found.docs[0]
  if (!doc) return
  const layout = (doc.layout || []) as unknown as Record<string, unknown>[]
  const hero = layout.find((b) => b.blockType === 'dHero')
  if (!hero || hero.firstStep === 'tiles') return
  hero.firstStep = 'tiles'
  await payload.update({ collection: 'pages', id: doc.id, data: { layout, _status: 'published' } as never, req, context: { disableRevalidate: true } })
  payload.logger.info({ msg: '[gas hero] first step set to tiles' })
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
