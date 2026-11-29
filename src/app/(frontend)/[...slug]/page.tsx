import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'

import { LayoutDoc } from '@/components/LayoutDoc'
import type { Crumb } from '@/components/blocks/shared'
import { buildMetadata } from '@/lib/metadata'
import { getBySlug, getPageByPath, getPayloadClient } from '@/lib/payload'
import { localiseUrl, resolveHref } from '@/lib/utils'
import type { Location, Page, Project } from '@/payload-types'

export const revalidate = 3600
export const dynamicParams = true

type Args = { params: Promise<{ slug: string[] }> }

const toPath = (slug: string[]) => `/${slug.map(decodeURIComponent).join('/')}`.replace(/\/+$/, '')

/** /projects/<slug> and /locations/<slug> live in their own collections. */
const PREFIXED = { projects: 'projects', locations: 'locations' } as const

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const published = { _status: { equals: 'published' } } as const
    const [pages, projects, locations] = await Promise.all([
      payload.find({ collection: 'pages', limit: 1000, depth: 0, select: { path: true }, where: published }),
      payload.find({ collection: 'projects', limit: 1000, depth: 0, select: { slug: true }, where: published }),
      payload.find({ collection: 'locations', limit: 1000, depth: 0, select: { slug: true }, where: published }),
    ])
    return [
      ...pages.docs.filter((d) => d.path && d.path !== '/').map((d) => ({ slug: d.path!.split('/').filter(Boolean) })),
      ...projects.docs.map((d) => ({ slug: ['projects', d.slug!] })),
      ...locations.docs.map((d) => ({ slug: ['locations', d.slug!] })),
    ]
  } catch {
    return [] // DB not reachable at build time: render on demand
  }
}

async function resolveDoc(slug: string[]): Promise<{ doc: Page | Project | Location; crumbs: Crumb[] } | null> {
  const path = toPath(slug)
  const page = await getPageByPath(path)
  if (page) {
    const crumbs = (page.breadcrumbs || [])
      .filter((b) => b.url && b.label)
      .map((b) => ({ label: b.label!, url: b.url! }))
    // Optional extra parent shown in the breadcrumbs only (e.g. "Products" above /gas-fires)
    const extra = page.breadcrumbParent
    if (extra && typeof extra === 'object' && extra.path && !crumbs.some((c) => c.url === extra.path)) {
      crumbs.unshift({ label: extra.title, url: extra.path })
    }
    return { doc: page, crumbs }
  }
  if (slug.length === 2 && slug[0] in PREFIXED) {
    const collection = PREFIXED[slug[0] as keyof typeof PREFIXED]
    const doc = await getBySlug(collection, slug[1])
    if (doc) {
      const parent = await getPageByPath(`/${slug[0]}`)
      return {
        doc: doc as Project | Location,
        crumbs: [
          ...(parent ? [{ label: slug[0], url: `/${slug[0]}` }] : []),
          { label: doc.title, url: path },
        ],
      }
    }
  }
  return null
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const found = await resolveDoc(slug)
  if (found) return buildMetadata(found.doc.meta, found.doc.title, toPath(slug))
  return { title: 'Page not found | Burning Desires' }
}

async function findRedirect(path: string) {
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

export default async function CatchAll({ params }: Args) {
  const { slug } = await params
  const found = await resolveDoc(slug)
  if (found) return <LayoutDoc doc={found.doc} crumbs={found.crumbs} />
  const to = await findRedirect(toPath(slug))
  if (to) permanentRedirect(localiseUrl(to))
  notFound()
}
