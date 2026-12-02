import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateEverything } from '@/hooks/revalidate'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'rating', 'showOnSite', 'updatedAt'] },
  defaultSort: 'createdAt',
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateEverything] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'content', type: 'textarea', required: true },
    { name: 'date', type: 'date', admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } } },
    {
      name: 'showOnSite',
      type: 'checkbox',
      label: 'Show on site',
      defaultValue: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Untick to hide this review everywhere. When no review is shown, the reviews sections are hidden (the Google rating pill stays).',
      },
    },
  ],
}
