import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

const postPath = (d: Record<string, unknown>) => (d.slug ? `/blog/${d.slug}` : null)

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    livePreview: {
      url: ({ data }) =>
        `${getServerURL()}/next/preview?path=${encodeURIComponent(`/blog/${data?.slug}`)}`,
    },
    preview: (data) =>
      `${getServerURL()}/next/preview?path=${encodeURIComponent(`/blog/${data?.slug}`)}`,
    useAsTitle: 'title',
    group: 'Blog',
    defaultColumns: ['title', 'publishedAt', '_status'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
  defaultSort: '-publishedAt',
  hooks: {
    afterChange: [revalidateDoc(postPath), revalidateDoc(() => '/blog')],
    afterDelete: [revalidateDelete(postPath)],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', type: 'textarea' },
    { name: 'content', type: 'richText', required: true },
    { name: 'author', type: 'text', admin: { position: 'sidebar' } },
    {
      name: 'sidebarCard',
      type: 'group',
      admin: { description: 'Optional link card under the "Help me choose" form beside the post.' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { type: 'row', fields: [{ name: 'title', type: 'text' }, { name: 'url', type: 'text' }] },
        { name: 'text', type: 'textarea' },
      ],
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
      hooks: {
        beforeChange: [({ value, siblingData }) => value ?? (siblingData._status === 'published' ? new Date() : value)],
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: { position: 'sidebar' },
    },
  ],
}
