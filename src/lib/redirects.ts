import 'server-only'

import { permanentRedirect } from 'next/navigation'

import { getPayloadClient } from './payload'
import { localiseUrl, resolveHref } from './utils'

/** Look the path up in the Redirects collection (with or without a trailing slash). */
export async function findRedirect(path: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { or: [{ from: { equals: path } }, { from: { equals: `${path}/` } }] },
    limit: 1,
    depth: 1,
  })
  const r = docs[0]
  if (!r) return null
  return resolveHref(r.to as Parameters<typeof resolveHref>[0])
}

/** Redirect if the Redirects collection has an entry for this path (call before notFound()). */
export async function redirectIfListed(path: string) {
  const to = await findRedirect(path)
  if (to) permanentRedirect(localiseUrl(to))
}
