import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * Site-wide settings. Tabs are unnamed so field paths stay flat
 * (e.g. settings.phone, settings.instagram.heading).
 */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'siteName', type: 'text', defaultValue: 'Burning Desires' },
                { name: 'phone', type: 'text' },
                { name: 'email', type: 'text' },
              ],
            },
            { name: 'address', type: 'textarea' },
            { name: 'openingHours', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Dark logo (white header).' } },
                {
                  name: 'logoLight',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { description: 'Light logo (over the home hero and in the footer).' },
                },
              ],
            },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['facebook', 'instagram', 'linkedin', 'x', 'youtube', 'tiktok', 'pinterest'].map((v) => ({ label: v, value: v })),
                    },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Trust bar',
          description: 'The Google rating strip under the home hero and on the appointment page.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'googleRating', type: 'number', defaultValue: 4 },
                { name: 'googleReviewCount', type: 'number', defaultValue: 70 },
                { name: 'googleReviewsUrl', type: 'text' },
              ],
            },
            { name: 'trustPoints', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
          ],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'defaultMetaDescription', type: 'textarea' },
            { name: 'defaultMetaImage', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Blog & Instagram',
          fields: [
            { name: 'latestPostsHeading', type: 'text', defaultValue: 'Latest from the Blog' },
            {
              name: 'blog',
              type: 'group',
              label: 'Blog pages',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'heading', type: 'text', defaultValue: 'Blog' },
                    { name: 'allLabel', type: 'text', defaultValue: 'All blog posts' },
                    { name: 'readMoreLabel', type: 'text', defaultValue: 'Read more' },
                    { name: 'relatedHeading', type: 'text', defaultValue: 'Related posts' },
                  ],
                },
                { name: 'metaTitle', type: 'text' },
                { name: 'metaDescription', type: 'textarea' },
              ],
            },
            {
              name: 'instagram',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'heading', type: 'text', defaultValue: 'FOLLOW US ON INSTAGRAM' },
                    { name: 'handle', type: 'text' },
                    { name: 'url', type: 'text' },
                  ],
                },
                {
                  name: 'images',
                  type: 'array',
                  maxRows: 14,
                  fields: [
                    { name: 'image', type: 'upload', relationTo: 'media', required: true },
                    { name: 'url', type: 'text', admin: { description: 'Link to the Instagram post.' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Product pages',
          fields: [
            {
              name: 'product',
              type: 'group',
              label: false,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'enquireLabel', type: 'text', defaultValue: 'Enquire Now' },
                    { name: 'enquireUrl', type: 'text', defaultValue: '/contact-us' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'rangeHeading', type: 'text', defaultValue: 'SEE THE REST OF THE RANGE' },
                    { name: 'viewAllLabel', type: 'text', defaultValue: 'VIEW ALL RANGE' },
                    { name: 'viewAllUrl', type: 'text', defaultValue: '/products' },
                  ],
                },
                { name: 'benefitsHeading', type: 'text' },
                {
                  name: 'benefits',
                  type: 'array',
                  fields: [
                    { name: 'icon', type: 'upload', relationTo: 'media' },
                    { name: 'title', type: 'text', required: true },
                    { name: 'text', type: 'textarea' },
                  ],
                },
                { name: 'postsHeading', type: 'text', defaultValue: 'INSPIRATION FROM BURNING DESIRES' },
              ],
            },
          ],
        },
        {
          label: '404 page',
          fields: [
            {
              name: 'notFound',
              type: 'group',
              label: false,
              fields: [
                { name: 'heading', type: 'text', defaultValue: 'Page not found' },
                { name: 'text', type: 'textarea', defaultValue: 'Sorry, the page you are looking for does not exist or has been moved.' },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Back to home' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
