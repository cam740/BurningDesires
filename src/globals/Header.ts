import type { Field, GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

const navLink = (): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'url', type: 'text', admin: { description: 'e.g. /gas-fires' } },
    ],
  },
]

/** Top bar links, main menu with dropdowns (plain lists or image cards) and the header buttons. */
export const Header: GlobalConfig = {
  slug: 'header',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'topLinks',
      type: 'array',
      labels: { singular: 'Link', plural: 'Top bar links' },
      fields: navLink(),
    },
    {
      name: 'navItems',
      type: 'array',
      labels: { singular: 'Menu item', plural: 'Main menu' },
      admin: { initCollapsed: true },
      fields: [
        ...navLink(),
        {
          name: 'style',
          type: 'select',
          defaultValue: 'list',
          options: [
            { label: 'Dropdown list (two columns)', value: 'list' },
            { label: 'Full-width image cards', value: 'cards' },
          ],
        },
        {
          name: 'children',
          type: 'array',
          labels: { singular: 'Dropdown link', plural: 'Dropdown links' },
          admin: { initCollapsed: true },
          fields: [
            ...navLink(),
            { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Used by the image-card dropdown.' } },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'ctaLabel', type: 'text', defaultValue: 'Visit the showroom' },
        { name: 'ctaUrl', type: 'text', defaultValue: '/book-a-visit' },
        { name: 'viewAllLabel', type: 'text', defaultValue: 'View all', admin: { description: 'Image-card button text.' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'mobilePrimaryLabel', type: 'text', defaultValue: 'Request an appointment' },
        { name: 'mobilePrimaryUrl', type: 'text', defaultValue: '/book-a-visit' },
      ],
    },
  ],
}
