import type { CollectionBeforeChangeHook, CollectionConfig, Field } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { layoutBlocks } from '@/blocks/config'
import { slugField } from '@/fields/slug'
import { fillBlockNames } from '@/hooks/blockNames'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

/**
 * Pages are nested (parent -> child) so URLs match the old site,
 * e.g. /gas-fires/inset-gas-fires. `path` is the full URL and is what
 * the frontend looks pages up by.
 */
const computePath: CollectionBeforeChangeHook = async ({ data, req, originalDoc }) => {
  const slug = data.slug ?? originalDoc?.slug
  const parentRef = data.parent !== undefined ? data.parent : originalDoc?.parent
  if (slug === 'home' && !parentRef) {
    data.path = '/'
    return data
  }
  let prefix = ''
  if (parentRef) {
    const parentId = typeof parentRef === 'object' ? parentRef.id : parentRef
    const parent = await req.payload.findByID({
      collection: 'pages',
      id: parentId,
      depth: 0,
      draft: true,
      req,
      select: { path: true },
    })
    prefix = parent?.path && parent.path !== '/' ? parent.path : ''
  }
  data.path = `${prefix}/${slug}`
  return data
}

/** Sidebar switches for the site-wide strips shown under a page's own sections. */
export const pageStripFields = (defaults: { posts: boolean; instagram: boolean }): Field[] => [
  {
    name: 'template',
    type: 'select',
    defaultValue: 'none',
    admin: {
      position: 'sidebar',
      description: 'Page design from the 2026 redesign. Use with the "(redesign)" layout blocks.',
    },
    options: [
      { label: 'Standard', value: 'none' },
      { label: 'Home', value: 'main' },
      { label: 'Service / category', value: 'services' },
      { label: 'Location', value: 'location' },
      { label: 'About', value: 'about' },
      { label: 'Contact', value: 'contact' },
    ],
  },
  {
    name: 'showLatestPosts',
    type: 'checkbox',
    label: 'Show "Latest from the Blog" strip',
    defaultValue: defaults.posts,
    admin: { position: 'sidebar' },
  },
  {
    name: 'showInstagram',
    type: 'checkbox',
    label: 'Show Instagram strip',
    defaultValue: defaults.instagram,
    admin: { position: 'sidebar' },
  },
]

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    livePreview: {
      url: ({ data }) =>
        `${getServerURL()}/next/preview?path=${encodeURIComponent((data?.path as string) || '/')}`,
    },
    preview: (data) =>
      `${getServerURL()}/next/preview?path=${encodeURIComponent((data?.path as string) || '/')}`,
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'path'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
  hooks: {
    beforeChange: [computePath, fillBlockNames],
    afterChange: [revalidateDoc((d) => d.path as string)],
    afterDelete: [revalidateDelete((d) => d.path as string)],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Layout',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: layoutBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
      ],
    },
    slugField('title', false),
    {
      name: 'path',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', readOnly: true, description: 'Full URL (generated).' },
    },
    {
      name: 'breadcrumbParent',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        position: 'sidebar',
        description: 'Optional page shown before this one in the breadcrumbs without changing the URL (e.g. Products › Gas fires).',
      },
    },
    ...pageStripFields({ posts: true, instagram: true }),
    {
      name: 'hideHeaderFooter',
      type: 'checkbox',
      label: 'Landing page (hide header and footer)',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
