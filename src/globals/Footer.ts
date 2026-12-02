import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'tagline', type: 'text', defaultValue: 'BRING COMFORT HOME' },
        { name: 'subTagline', type: 'text', defaultValue: 'Where Quality Meets Style' },
      ],
    },
    {
      name: 'menus',
      type: 'array',
      maxRows: 2,
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          dbName: 'footer_menu_links',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Contact column',
      fields: [
        { name: 'contactHeading', type: 'text', defaultValue: 'Contact' },
        {
          type: 'row',
          fields: [
            {
              name: 'phone',
              type: 'text',
              admin: { hidden: true, description: 'No longer used: the footer shows the Site settings phone.' },
            },
            {
              name: 'email',
              type: 'text',
              admin: { hidden: true, description: 'No longer used: the footer shows the Site settings email.' },
            },
          ],
        },
        {
          name: 'address',
          type: 'textarea',
          admin: { hidden: true, description: 'No longer used: the footer shows the Site settings address.' },
        },
        {
          type: 'ui',
          name: 'contactNote',
          admin: { components: { Field: '/components/admin/Note#SettingsNote' } },
        },
        {
          name: 'hours',
          type: 'array',
          labels: { singular: 'Row', plural: 'Opening hours' },
          fields: [{ type: 'row', fields: [{ name: 'label', type: 'text' }, { name: 'value', type: 'text' }] }],
        },
        { name: 'followHeading', type: 'text', defaultValue: 'Follow us' },
      ],
    },
    {
      name: 'linkGroups',
      type: 'array',
      labels: { singular: 'Link group', plural: 'Link groups' },
      admin: {
        description: 'Extra link lists under the footer columns, e.g. "Areas we cover" and "Our projects".',
        initCollapsed: true,
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          dbName: 'footer_link_group_links',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'accreditations',
      type: 'array',
      labels: { singular: 'Logo', plural: 'Accreditation logos' },
      admin: { description: 'Logos shown in the footer, e.g. Gas Safe, HETAS, Google reviews.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', required: true },
            { name: 'url', type: 'text' },
            { name: 'stars', type: 'checkbox', label: 'Show rating stars under it', defaultValue: false },
          ],
        },
      ],
    },
    { name: 'copyright', type: 'text', defaultValue: 'Copyright ©Burning Desires. All Rights Reserved' },
    {
      name: 'legalLinks',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
