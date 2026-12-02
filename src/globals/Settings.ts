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
                { name: 'phone', type: 'text', admin: { description: 'Shown everywhere on the site (header, footer, area pages).' } },
                { name: 'email', type: 'text', admin: { description: 'The one contact email shown everywhere on the site.' } },
              ],
            },
            {
              name: 'enquiryEmail',
              type: 'text',
              label: 'Enquiry notification email',
              admin: {
                description:
                  'Where new enquiries are emailed (each form\'s "Emails" tab is set to this address by default). Leave empty to use the contact email above.',
              },
            },
            { name: 'address', type: 'textarea', admin: { description: 'One line per row, e.g. "137–141 Garstang Road", "Fulwood", "Preston PR2 3EB".' } },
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
            {
              name: 'defaultMetaImage',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Share image (og:image) for every page that has no image of its own. 1200×630 or larger works best.' },
            },
            {
              name: 'business',
              type: 'group',
              label: 'Business details for search engines (structured data)',
              admin: {
                description:
                  'Used in the LocalBusiness structured data. Name, phone, logo and social links come from the Company tab; opening hours from the rows below.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'streetAddress', type: 'text' },
                    { name: 'addressLocality', type: 'text', label: 'Town' },
                    { name: 'addressRegion', type: 'text', label: 'County' },
                    { name: 'postalCode', type: 'text' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'latitude', type: 'number' },
                    { name: 'longitude', type: 'number' },
                  ],
                },
                {
                  name: 'openingHours',
                  type: 'array',
                  labels: { singular: 'Opening hours row', plural: 'Opening hours' },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'days',
                          type: 'select',
                          hasMany: true,
                          required: true,
                          options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => ({ label: d, value: d })),
                        },
                        { name: 'opens', type: 'text', admin: { description: '24h, e.g. 09:00' } },
                        { name: 'closes', type: 'text', admin: { description: '24h, e.g. 17:00' } },
                      ],
                    },
                  ],
                },
                {
                  name: 'areaServed',
                  type: 'textarea',
                  admin: { description: 'Towns and counties served, one per line.' },
                },
              ],
            },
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
                  admin: {
                    description:
                      'The Instagram strip is only shown when EVERY row links to a real post (https://www.instagram.com/p/… or /reel/…). Placeholder links such as instagram.com/p/example1 hide the whole strip.',
                  },
                  fields: [
                    { name: 'image', type: 'upload', relationTo: 'media', required: true },
                    { name: 'url', type: 'text', admin: { description: 'Link to the Instagram post, e.g. https://www.instagram.com/p/AbC123xyz/' } },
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
          label: 'Tracking & cookies',
          description:
            'Google Tag Manager, Google Analytics 4 and the Meta Pixel load only on the live site (SITE_INDEXABLE=true) or with ?debug-tracking=1. Google tags start with consent denied (Consent Mode v2); the Meta Pixel loads only after marketing consent.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'gtmId', type: 'text', label: 'Google Tag Manager ID', defaultValue: 'GTM-PS7G6BDM' },
                { name: 'ga4Id', type: 'text', label: 'Google Analytics 4 ID', defaultValue: 'G-DT9H6PY4Z7' },
                { name: 'metaPixelId', type: 'text', label: 'Meta Pixel ID', defaultValue: '1991365184844472' },
              ],
            },
            {
              name: 'consent',
              type: 'group',
              label: 'Cookie banner',
              fields: [
                { name: 'heading', type: 'text', defaultValue: 'We use cookies' },
                {
                  name: 'text',
                  type: 'textarea',
                  defaultValue:
                    'We use essential cookies to make this site work. With your consent we also use analytics cookies to understand how the site is used, and marketing cookies to show you relevant adverts.',
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'acceptLabel', type: 'text', defaultValue: 'Accept all' },
                    { name: 'rejectLabel', type: 'text', defaultValue: 'Reject all' },
                    { name: 'manageLabel', type: 'text', defaultValue: 'Manage choices' },
                    { name: 'saveLabel', type: 'text', defaultValue: 'Save choices' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'necessaryLabel', type: 'text', defaultValue: 'Essential' },
                    { name: 'necessaryText', type: 'text', defaultValue: 'Needed for the site to work. Always on.' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'analyticsLabel', type: 'text', defaultValue: 'Analytics' },
                    { name: 'analyticsText', type: 'text', defaultValue: 'Google Analytics, to see which pages are useful.' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'marketingLabel', type: 'text', defaultValue: 'Marketing' },
                    { name: 'marketingText', type: 'text', defaultValue: 'Google Ads and Meta (Facebook/Instagram) adverts.' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'policyLabel', type: 'text', defaultValue: 'Privacy policy' },
                    { name: 'policyUrl', type: 'text', defaultValue: '/privacy-policy' },
                    { name: 'settingsLinkLabel', type: 'text', defaultValue: 'Cookie settings', admin: { description: 'Footer link that reopens the banner.' } },
                  ],
                },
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
