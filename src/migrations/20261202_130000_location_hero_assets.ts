import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Location page fixes from the owner's export of Location.dc.html:
 * - uploads the export's own photos (public/design/home/<hash>.*) and puts them on
 *   /locations/manchester in place of the stand-in site photos;
 * - gives the Manchester hero the design's look (white text, tinted photo, image tiles);
 * - sets the default photo for the hero every other area page now gets.
 * Re-running finds the same Media by sourceUrl and sets the same values.
 */

type Json = Record<string, unknown>

const FILES = {
  intro: ['32840664ad9c84a5e8367565d846621c.webp', 'Kalfire gas fire in a dark feature wall in a Manchester home'],
  mediaWall: ['f2234756d4cf58bbb07f3ed4dcfa3c64.webp', 'Media wall with an inset log-effect fire beneath a wall-mounted TV in a neutral living room'],
  type0: ['1e463130f563b71edc5c65d17c7b0129.jpg', 'Cast iron stove set in a classic white fireplace surround'],
  type1: ['52dfedee1d317db461fc21615bb61aea.jpg', 'Long electric fire with a log-effect fuel bed'],
  type2: ['2f0f8b8228775100fca860bd27c37dfc.jpg', 'Wood-burning stove'],
  type3: ['e0463bc2a529c2734d61b8fd63377360.jpg', 'Bioethanol fire'],
  where: ['0d139717f52749fe635ba6996b0dff1e.jpg', 'Kalfire gas fire in a dark feature wall in a Manchester home'],
  areaHero: ['hero-location.jpg', 'Double-sided gas fire in a dark column between a lounge and dining room'],
} as const

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[location hero] ${msg}` })

  const ids: Record<string, number | null> = {}
  for (const [key, [file, alt]] of Object.entries(FILES)) {
    const sourceUrl = `design:${file}`
    const found = await payload.find({ collection: 'media', where: { sourceUrl: { equals: sourceUrl } }, limit: 1, depth: 0, req })
    if (found.docs[0]) {
      ids[key] = found.docs[0].id
      if (found.docs[0].alt !== alt) await payload.update({ collection: 'media', id: found.docs[0].id, data: { alt }, req, context })
      continue
    }
    const filePath = path.resolve(process.cwd(), 'public/design/home', file)
    if (!fs.existsSync(filePath)) {
      log(`missing ${file}`)
      ids[key] = null
      continue
    }
    const doc = await payload.create({ collection: 'media', data: { alt, sourceUrl }, filePath, req, context })
    ids[key] = doc.id
  }

  const found = await payload.find({ collection: 'locations', where: { slug: { equals: 'manchester' } }, limit: 1, depth: 0, req })
  const doc = found.docs[0]
  if (doc) {
    const layout = (doc.layout || []) as unknown as Json[]
    const first = (type: string, test: (b: Json) => boolean = () => true) => layout.find((b) => b.blockType === type && test(b))
    const hero = first('dHero')
    if (hero) Object.assign(hero, { textColor: 'light', overlay: true, firstStep: 'tiles' })
    const intro = first('dFeature', (b) => b.style === 'card')
    if (intro && ids.intro) intro.image = ids.intro
    const range = first('dRange')
    if (range) {
      if (ids.mediaWall) range.asideImage = ids.mediaWall
      const items = (range.items || []) as Json[]
      ;(['type0', 'type1', 'type2', 'type3'] as const).forEach((k, i) => {
        if (items[i] && ids[k]) items[i].image = ids[k]
      })
    }
    const where = first('dShowroom', (b) => Boolean(b.alt))
    if (where && ids.where) where.image = ids.where
    await payload.update({ collection: 'locations', id: doc.id, data: { layout, _status: 'published' } as never, req, context })
    log('manchester')
  }

  if (ids.areaHero) {
    const settings = (await payload.findGlobal({ slug: 'settings', depth: 0, req })) as unknown as Json
    const areaHero = { ...((settings.areaHero as Json) || {}), image: ids.areaHero }
    await payload.updateGlobal({ slug: 'settings', data: { areaHero } as never, req, context })
    log('settings')
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content migration: restore from a database backup if needed.
}
