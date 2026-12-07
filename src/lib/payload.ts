import 'server-only'

import config from '@payload-config'
import { draftMode } from 'next/headers'
import { type DataFromCollectionSlug, getPayload } from 'payload'
import { cache } from 'react'

export const getPayloadClient = () => getPayload({ config })

export const isDraft = async () => {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

export const getGlobals = cache(async () => {
  const payload = await getPayloadClient()
  const [header, footer, settings, estimator] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 1 }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
    payload.findGlobal({ slug: 'settings', depth: 1 }),
    payload.findGlobal({ slug: 'estimator', depth: 1 }),
  ])
  return { header, footer, settings, estimator }
})

export const getPageByPath = cache(async (path: string) => {
  const payload = await getPayloadClient()
  const draft = await isDraft()
  const res = await payload.find({
    collection: 'pages',
    where: { path: { equals: path } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return res.docs[0] ?? null
})

type SlugCollection = 'posts' | 'projects' | 'locations' | 'products'

export const getBySlug = cache(async <C extends SlugCollection>(collection: C, slug: string) => {
  const payload = await getPayloadClient()
  const draft = await isDraft()
  const res = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return (res.docs[0] ?? null) as DataFromCollectionSlug<C> | null
})

export const getPostBySlug = (slug: string) => getBySlug('posts', slug)

export const getLatestPosts = cache(async (limit = 3, exclude?: number | string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    depth: 1,
    limit,
    sort: '-publishedAt',
    where: {
      and: [
        { _status: { equals: 'published' } },
        { featuredImage: { exists: true } },
        ...(exclude ? [{ id: { not_equals: exclude } }] : []),
      ],
    },
  })
  return res.docs
})

/** Reviews ticked "Show on site". */
export const visibleReviews = <T extends { showOnSite?: boolean | null }>(r: T[]) => r.filter((x) => x.showOnSite !== false)

export const getReviews = cache(async () => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'reviews', depth: 0, limit: 12, sort: 'createdAt', where: { showOnSite: { not_equals: false } } })
  return res.docs
})

export const getForm = cache(async (id: number | string) => {
  const payload = await getPayloadClient()
  try {
    return await payload.findByID({ collection: 'forms', id, depth: 0 })
  } catch {
    return null
  }
})
