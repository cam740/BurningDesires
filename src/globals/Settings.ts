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
          label: 'Redesign',
          description: 'Shared copy for the redesigned pages: rating, trust strip, "Help me choose" and the quote form panel.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'ratingLabel', type: 'text', defaultValue: 'Rated on Google' },
                { name: 'reviewsLinkLabel', type: 'text', defaultValue: 'Read all reviews on' },
              ],
            },
            {
              name: 'trustStrip',
              type: 'array',
              labels: { singular: 'Item', plural: 'Trust strip' },
              fields: [{ type: 'row', fields: [{ name: 'value', type: 'text', required: true }, { name: 'label', type: 'text' }, { name: 'url', type: 'text' }] }],
            },
            {
              name: 'helpMeChoose',
              type: 'group',
              label: '"Help me choose" form',
              admin: {
                description:
                  'Step 1 uses the form\'s "fuel" field, step 2 its "chimney" and "budget" fields, step 3 the contact fields and "nextStep". Labels and options come from the form.',
              },
              fields: [
                { name: 'form', type: 'relationship', relationTo: 'forms' },
                {
                  type: 'row',
                  fields: [
                    { name: 'title', type: 'text', defaultValue: 'Help me choose' },
                    { name: 'step2Title', type: 'text', defaultValue: 'Tell us about your home' },
                    { name: 'step3Title', type: 'text', defaultValue: 'Where should we send your ideas?' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'nextLabel', type: 'text', defaultValue: 'Next' },
                    { name: 'backLabel', type: 'text', defaultValue: 'Back' },
                    { name: 'callLabel', type: 'text', defaultValue: 'or call' },
                    { name: 'sendAnotherLabel', type: 'text', defaultValue: 'Send another' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'ofLabel', type: 'text', defaultValue: 'of', admin: { description: 'As in "1 of 3".' } },
                    { name: 'lastStepLabel', type: 'text', defaultValue: 'Last step' },
                    { name: 'doneLabel', type: 'text', defaultValue: 'Done' },
                  ],
                },
                {
                  name: 'firstStep',
                  type: 'select',
                  defaultValue: 'dropdown',
                  options: [
                    { label: 'Dropdown', value: 'dropdown' },
                    { label: 'Image tiles', value: 'tiles' },
                  ],
                },
                {
                  name: 'tileImages',
                  type: 'array',
                  admin: { description: 'Images for the image-tile first step, by fuel option value.' },
                  fields: [{ type: 'row', fields: [{ name: 'value', type: 'text', required: true }, { name: 'image', type: 'upload', relationTo: 'media' }] }],
                },
              ],
            },
            {
              name: 'quote',
              type: 'group',
              label: 'Quote form panel',
              fields: [
                { name: 'heading', type: 'textarea', admin: { rows: 2 } },
                { name: 'text', type: 'textarea' },
                { name: 'form', type: 'relationship', relationTo: 'forms' },
                {
                  type: 'row',
                  fields: [
                    { name: 'callLabel', type: 'text', defaultValue: 'Call' },
                    { name: 'note', type: 'text' },
                  ],
                },
              ],
            },
            {
              name: 'areaHero',
              type: 'group',
              label: 'Area pages hero',
              admin: {
                description:
                  'The hero on every /locations/* page that does not use a redesign template. The H1 is the page\'s own hero heading; the photo is the page\'s showroom image, or this default.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'eyebrow', type: 'text', defaultValue: 'Fireplace supply and installation' },
                    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Default background photo.' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'showRating', type: 'checkbox', defaultValue: true, label: 'Google rating pill' },
                    { name: 'showHelpMeChoose', type: 'checkbox', defaultValue: true, label: '"Help me choose" panel' },
                    { name: 'textColor', type: 'select', defaultValue: 'light', options: [{ label: 'Dark text', value: 'dark' }, { label: 'White text', value: 'light' }] },
                    { name: 'overlay', type: 'checkbox', defaultValue: true, label: 'Tint the photo' },
                    {
                      name: 'firstStep',
                      type: 'select',
                      defaultValue: 'tiles',
                      options: [
                        { label: 'Image tiles', value: 'tiles' },
                        { label: 'Dropdown', value: 'dropdown' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'blogEyebrow', type: 'text', defaultValue: 'News and advice' },
                { name: 'blogPageTitle', type: 'text', admin: { description: 'Blog page H1 (the breadcrumb uses Blog pages → Heading).' } },
                { name: 'reviewsHeading', type: 'text', defaultValue: 'Hear from our fireplace customers', admin: { description: 'Reviews heading under blog posts.' } },
                { name: 'mapUrl', type: 'text', admin: { description: 'Google Maps link for "Get directions".' } },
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
