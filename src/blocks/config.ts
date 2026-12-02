import type { Block, Field } from 'payload'

import { designBlocks } from '@/blocks/design'
import { link, linkArray } from '@/fields/link'

/**
 * Layout blocks. Each one mirrors a section type ("flexible content" layout) of the
 * original site, so editors build pages from the same pieces the old site used.
 */

const heading: Field = {
  name: 'heading',
  type: 'textarea',
  admin: { rows: 2, description: 'Press Enter for a line break.' },
}
const content = (name = 'content', label?: string): Field => ({ name, label, type: 'richText' })
const image = (name = 'image', description?: string): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  admin: description ? { description } : undefined,
})
const removeBottomMargin: Field = {
  name: 'removeBottomMargin',
  type: 'checkbox',
  defaultValue: false,
  admin: { description: 'Tighten the space under this section.' },
}

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'static',
      options: [
        { label: 'Static (breadcrumbs, title and intro)', value: 'static' },
        { label: 'Full-screen image slider', value: 'slider' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Static hero',
      admin: { condition: (_, s) => s?.style !== 'slider' },
      fields: [
        heading,
        content('subheading', 'Intro (large italic text)'),
        { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'slides',
      type: 'array',
      admin: { condition: (_, s) => s?.style === 'slider', initCollapsed: true },
      fields: [
        image('image'),
        { name: 'eyebrow', type: 'text' },
        heading,
        { name: 'subheading', type: 'textarea' },
        linkArray('links', 'Buttons', 2),
      ],
    },
    {
      name: 'background',
      type: 'select',
      defaultValue: 'image',
      admin: {
        condition: (_, s) => s?.style === 'slider',
        description: 'Animated fire replaces the slide image with the looping fire scene from the redesign.',
      },
      options: [
        { label: 'Slide image', value: 'image' },
        { label: 'Animated fire', value: 'fire' },
      ],
    },
    {
      name: 'showTrustBar',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show the Google rating and trust points strip (edit them in Site settings).' },
    },
    removeBottomMargin,
  ],
}

export const PageHeader: Block = {
  slug: 'pageHeader',
  interfaceName: 'PageHeaderBlock',
  labels: { singular: 'Page header', plural: 'Page headers' },
  fields: [
    { name: 'heading', type: 'text', admin: { description: 'Large page title. Leave empty to only show breadcrumbs.' } },
    { name: 'subheading', type: 'text', admin: { description: 'Optional italic line under the title.' } },
    { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
    linkArray('links', 'Buttons', 2),
    image('image', 'Wide banner image under the title.'),
    {
      name: 'cardEyebrow',
      type: 'text',
      admin: { description: 'Small grey line above each card title, e.g. "Gas Fires in Preston".' },
    },
    {
      name: 'cards',
      type: 'array',
      labels: { singular: 'Category card', plural: 'Category cards' },
      admin: { initCollapsed: true, description: 'Cards that overlap the banner (sub-categories).' },
      fields: [{ name: 'title', type: 'text', required: true }, image('image'), link({ name: 'link' })],
    },
  ],
}

export const DisplayImage: Block = {
  slug: 'displayImage',
  interfaceName: 'DisplayImageBlock',
  labels: { singular: 'Display image', plural: 'Display images' },
  fields: [image('image'), { ...heading, admin: { description: 'Large text over the image.' } }, link({ name: 'link' })],
}

export const TextBlock: Block = {
  slug: 'textBlock',
  interfaceName: 'TextBlockType',
  labels: { singular: 'Text', plural: 'Text blocks' },
  fields: [
    heading,
    { name: 'intro', type: 'text', admin: { description: 'Small line above the heading.' } },
    content('content'),
    {
      name: 'splitText',
      type: 'checkbox',
      label: 'Split layout (large intro + two text columns)',
      defaultValue: false,
    },
    { name: 'content2', label: 'Second column', type: 'richText', admin: { condition: (_, s) => Boolean(s?.splitText) } },
    { name: 'outlineText', type: 'text', admin: { description: 'Huge word shown above the text (e.g. "Bespoke").' } },
    link({ name: 'link', label: 'Button' }),
    removeBottomMargin,
  ],
}

export const Columns: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Columns', plural: 'Columns' },
  fields: [
    heading,
    content('content', 'Intro'),
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'image',
          options: [
            { label: 'Image cards', value: 'image' },
            { label: 'Icons', value: 'icon' },
            { label: 'Icons beside heading', value: 'iconAside' },
          ],
        },
        {
          name: 'columns',
          type: 'select',
          defaultValue: '3',
          options: ['2', '3', '4', '5'].map((v) => ({ label: `${v} columns`, value: v })),
        },
        {
          name: 'textAlign',
          type: 'select',
          defaultValue: 'left',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Centre', value: 'center' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'carousel', type: 'checkbox', label: 'Show as a carousel', defaultValue: false },
        { name: 'mobileCarousel', type: 'checkbox', label: 'Carousel on mobile only', defaultValue: false },
      ],
    },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Column', plural: 'Columns' },
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'fullImage',
          options: [
            { label: 'Image with title over it', value: 'fullImage' },
            { label: 'Text only (big title and button)', value: 'content' },
          ],
        },
        image('image', 'For icon layouts this is the icon (a default icon is used if empty).'),
        heading,
        { name: 'subheading', type: 'text' },
        content('content'),
        link({ name: 'link' }),
        { name: 'badge', type: 'text', admin: { description: 'Optional badge, e.g. "Award-winning".' } },
      ],
    },
    removeBottomMargin,
  ],
}

export const CallToAction: Block = {
  slug: 'callToAction',
  interfaceName: 'CallToActionBlock',
  labels: { singular: 'Call to action (black panel + image)', plural: 'Calls to action' },
  fields: [heading, content('content'), link({ name: 'link', label: 'Button' }), image('image')],
}

export const Carousel: Block = {
  slug: 'carousel',
  interfaceName: 'CarouselBlock',
  labels: { singular: 'Carousel', plural: 'Carousels' },
  fields: [
    heading,
    content('content', 'Intro'),
    {
      name: 'style',
      type: 'select',
      defaultValue: 'columned',
      options: [
        { label: 'Two cards per view (text reveals on hover)', value: 'columned' },
        { label: 'Large single image', value: 'large' },
      ],
    },
    {
      name: 'slides',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [image('image'), heading, content('content'), link({ name: 'link' })],
    },
    link({ name: 'link', label: 'Button under the carousel' }),
  ],
}

export const Reviews: Block = {
  slug: 'reviews',
  interfaceName: 'ReviewsBlock',
  labels: { singular: 'Reviews', plural: 'Reviews' },
  fields: [
    heading,
    content('content', 'Intro'),
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
      admin: { description: 'Leave empty to show the latest reviews from the Reviews collection.' },
    },
    link({ name: 'link', label: 'Button' }),
  ],
}

export const Faqs: Block = {
  slug: 'faqs',
  interfaceName: 'FaqsBlock',
  labels: { singular: 'FAQs', plural: 'FAQs' },
  fields: [
    heading,
    content('content', 'Intro'),
    {
      name: 'questions',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [{ name: 'question', type: 'text', required: true }, content('answer')],
    },
    link({ name: 'link', label: 'Button' }),
    image('image', 'Optional image shown under the heading (desktop).'),
  ],
}

export const TwoColumn: Block = {
  slug: 'twoColumn',
  interfaceName: 'TwoColumnBlock',
  labels: { singular: 'Two columns (coloured panel + image)', plural: 'Two columns' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'First (smaller) heading line, e.g. "SEE THEM".' } },
    heading,
    content('content'),
    link({ name: 'link', label: 'Button' }),
    image('image'),
    {
      type: 'row',
      fields: [
        {
          name: 'background',
          type: 'select',
          defaultValue: 'green',
          options: [
            { label: 'Green', value: 'green' },
            { label: 'Brown', value: 'brown' },
            { label: 'None (white)', value: 'none' },
          ],
        },
        { name: 'reverse', type: 'checkbox', label: 'Image on the left', defaultValue: false },
        { name: 'fullWidth', type: 'checkbox', label: 'Full width (edge to edge)', defaultValue: false },
        { name: 'smallHeading', type: 'checkbox', defaultValue: false },
      ],
    },
    removeBottomMargin,
  ],
}

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Gallery', plural: 'Galleries' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'basic',
      options: [
        { label: 'Grid of three', value: 'basic' },
        { label: 'Large slider', value: 'slider' },
      ],
    },
    { name: 'images', type: 'array', admin: { initCollapsed: true }, fields: [image('image')] },
    content('intro', 'Text under the images'),
    link({ name: 'link', label: 'Button' }),
    removeBottomMargin,
  ],
}

export const LocationShowroom: Block = {
  slug: 'locationShowroom',
  interfaceName: 'LocationShowroomBlock',
  labels: { singular: 'Showroom (image + map + contact)', plural: 'Showroom blocks' },
  fields: [
    image('image'),
    { name: 'mapEmbedUrl', type: 'text', admin: { description: 'Google Maps "embed a map" URL.' } },
    {
      type: 'row',
      fields: [
        { name: 'contactLabel', type: 'text', defaultValue: 'Contact us' },
        { name: 'phone', type: 'text', admin: { hidden: true } },
        { name: 'email', type: 'text', admin: { hidden: true } },
      ],
    },
    { name: 'contactNote', type: 'ui', admin: { components: { Field: '/components/admin/Note#SettingsNote' } } },
    link({ name: 'link', label: 'Button' }),
  ],
}

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlockType',
  labels: { singular: 'Form (text + form)', plural: 'Forms' },
  fields: [heading, content('content'), { name: 'form', type: 'relationship', relationTo: 'forms', required: true }],
}

export const TwoColumnRepeater: Block = {
  slug: 'twoColumnRepeater',
  interfaceName: 'TwoColumnRepeaterBlock',
  labels: { singular: 'Image tiles (two per row)', plural: 'Image tiles' },
  fields: [
    content('content', 'Intro'),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [image('image'), heading, content('content'), link({ name: 'link' })],
    },
  ],
}

export const MapBlock: Block = {
  slug: 'map',
  interfaceName: 'MapBlock',
  labels: { singular: 'Map', plural: 'Maps' },
  fields: [{ name: 'embedUrl', type: 'text', required: true, admin: { description: 'Google Maps embed URL.' } }],
}

export const Video: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  labels: { singular: 'Video + text', plural: 'Videos' },
  fields: [
    { name: 'videoUrl', type: 'text', admin: { description: 'MP4 or YouTube URL.' } },
    { name: 'videoFile', type: 'upload', relationTo: 'media', admin: { description: 'Or upload a video file.' } },
    content('content'),
    link({ name: 'link', label: 'Button' }),
  ],
}

export const InfoBlock: Block = {
  slug: 'infoBlock',
  interfaceName: 'InfoBlockType',
  labels: { singular: 'Info panel (CTA tile + text)', plural: 'Info panels' },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 2,
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'text',
          options: [
            { label: 'CTA tile', value: 'cta' },
            { label: 'Text', value: 'text' },
          ],
        },
        heading,
        content('content'),
        link({ name: 'link', label: 'Button' }),
      ],
    },
  ],
}

export const LinkList: Block = {
  slug: 'linkList',
  interfaceName: 'LinkListBlock',
  labels: { singular: 'Link list', plural: 'Link lists' },
  fields: [{ name: 'links', type: 'array', admin: { initCollapsed: true }, fields: [link({ name: 'link' })] }],
}

export const ContactForm: Block = {
  slug: 'contactForm',
  interfaceName: 'ContactFormBlock',
  labels: { singular: 'Contact intro + form', plural: 'Contact forms' },
  fields: [
    heading,
    { name: 'formHeading', type: 'text', defaultValue: 'Get in touch' },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
  ],
}

export const ContactDetails: Block = {
  slug: 'contactDetails',
  interfaceName: 'ContactDetailsBlock',
  labels: { singular: 'Contact details strip', plural: 'Contact details' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'visitLabel', type: 'text', defaultValue: 'Visit us' },
        { name: 'contactLabel', type: 'text', defaultValue: 'Contact us' },
        { name: 'followLabel', type: 'text', defaultValue: 'Follow us' },
      ],
    },
    {
      name: 'note',
      type: 'ui',
      admin: { components: { Field: '/components/admin/Note#SettingsNote' } },
    },
  ],
}

export const Appointment: Block = {
  slug: 'appointment',
  interfaceName: 'AppointmentBlock',
  labels: { singular: 'Appointment request', plural: 'Appointment requests' },
  fields: [
    { name: 'backLabel', type: 'text', defaultValue: 'Back' },
    heading,
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    { name: 'showTrustBar', type: 'checkbox', defaultValue: true },
    { name: 'note', type: 'textarea', admin: { description: 'Small print under the form.' } },
  ],
}

export const LogoStrip: Block = {
  slug: 'logoStrip',
  interfaceName: 'LogoStripBlock',
  labels: { singular: 'Logo strip (brands or accreditations)', plural: 'Logo strips' },
  fields: [
    heading,
    {
      name: 'logos',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true, admin: { description: 'The logo’s alt text names the brand.' } },
        { name: 'url', type: 'text', admin: { description: 'Optional link, e.g. /brands/kalfire' } },
      ],
    },
    link({ name: 'link', label: 'Button' }),
  ],
}

export const layoutBlocks: Block[] = [
  Hero,
  PageHeader,
  TextBlock,
  Columns,
  DisplayImage,
  CallToAction,
  Carousel,
  TwoColumn,
  TwoColumnRepeater,
  Gallery,
  InfoBlock,
  Reviews,
  Faqs,
  FormBlock,
  LocationShowroom,
  MapBlock,
  Video,
  LinkList,
  ContactForm,
  ContactDetails,
  Appointment,
  LogoStrip,
  ...designBlocks,
]
