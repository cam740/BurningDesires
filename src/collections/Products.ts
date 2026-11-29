import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

/** Shop products (outdoor stoves etc.), shown at /product/<slug>. */
export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'price', '_status'],
    livePreview: {
      url: ({ data }) => `${getServerURL()}/next/preview?path=${encodeURIComponent(`/product/${data?.slug}`)}`,
    },
    preview: (data) => `${getServerURL()}/next/preview?path=${encodeURIComponent(`/product/${data?.slug}`)}`,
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
    afterChange: [revalidateDoc((d) => (d.slug ? `/product/${d.slug}` : null)), revalidateDoc(() => '/products')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'price', type: 'number', admin: { description: 'Price in £. Leave empty to hide.' } },
        { name: 'sortOrder', type: 'number', defaultValue: 0 },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Main product image.' } },
    {
      name: 'gallery',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'description', type: 'richText' },
    {
      type: 'collapsible',
      label: 'Warranty / supporting section',
      fields: [
        { name: 'supportingHeading', type: 'text' },
        { name: 'supportingContent', type: 'richText' },
        { name: 'supportingButtonLabel', type: 'text', admin: { description: 'Button that links to the enquiry page.' } },
        { name: 'benefitsHeading', type: 'text', admin: { description: 'e.g. "Your warranty covers:"' } },
        { name: 'benefits', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    slugField(),
  ],
}
