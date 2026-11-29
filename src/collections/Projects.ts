import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { layoutBlocks } from '@/blocks/config'
import { slugField } from '@/fields/slug'
import { fillBlockNames } from '@/hooks/blockNames'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

import { pageStripFields } from './Pages'

/**
 * Collections whose documents live under a fixed URL prefix and are built from
 * the same layout blocks as pages: projects (/projects/…) and areas (/locations/…).
 */
export const layoutCollection = (opts: {
  slug: string
  prefix: string
  singular: string
  plural: string
  description: string
}): CollectionConfig => {
  const pathOf = (d: Record<string, unknown>) => (d.slug ? `${opts.prefix}/${d.slug}` : null)
  return {
    slug: opts.slug,
    labels: { singular: opts.singular, plural: opts.plural },
    admin: {
      useAsTitle: 'title',
      group: 'Content',
      description: opts.description,
      defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
      livePreview: {
        url: ({ data }) =>
          `${getServerURL()}/next/preview?path=${encodeURIComponent(`${opts.prefix}/${data?.slug}`)}`,
      },
      preview: (data) => `${getServerURL()}/next/preview?path=${encodeURIComponent(`${opts.prefix}/${data?.slug}`)}`,
    },
    access: {
      create: authenticated,
      delete: authenticated,
      read: authenticatedOrPublished,
      update: authenticated,
    },
    versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
    defaultSort: 'sortOrder',
    hooks: {
      beforeChange: [fillBlockNames],
      afterChange: [revalidateDoc(pathOf), revalidateDoc(() => opts.prefix)],
      afterDelete: [revalidateDelete(pathOf)],
    },
    fields: [
      { name: 'title', type: 'text', required: true },
      {
        type: 'tabs',
        tabs: [
          {
            label: 'Layout',
            fields: [{ name: 'layout', type: 'blocks', blocks: layoutBlocks, admin: { initCollapsed: true } }],
          },
        ],
      },
      slugField(),
      { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
      ...pageStripFields({ posts: false, instagram: false }),
    ],
  }
}

export const Projects = layoutCollection({
  slug: 'projects',
  prefix: '/projects',
  singular: 'Project',
  plural: 'Projects',
  description: 'Case studies, shown at /projects/<slug>.',
})

export const Locations = layoutCollection({
  slug: 'locations',
  prefix: '/locations',
  singular: 'Area page',
  plural: 'Area pages',
  description: 'Local landing pages, shown at /locations/<slug>.',
})
