import type { Block, Field } from 'payload'

import { link, linkArray } from '@/fields/link'

/**
 * Blocks for the 2026 redesign. Each one reproduces a section of the designer's page
 * templates (Main, Services, Location, About, Contact, BlogHub, BlogPost); the copy and
 * images live in these fields so editors can change them in /admin.
 */

const img = (name = 'image', description?: string): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  admin: description ? { description } : undefined,
})
const text = (name: string, description?: string): Field => ({ name, type: 'text', admin: description ? { description } : undefined })
const area = (name: string, description = 'Press Enter for a line break.'): Field => ({
  name,
  type: 'textarea',
  admin: { rows: 2, description },
})
const rich = (name: string, label?: string): Field => ({ name, label, type: 'richText' })
const url = (name = 'url'): Field => ({ name, type: 'text', admin: { description: 'e.g. /gas-fires, tel:… or https://…' } })
const style = (options: [string, string][], defaultValue = options[0][1]): Field => ({
  name: 'style',
  type: 'select',
  defaultValue,
  options: options.map(([label, value]) => ({ label, value })),
})
const alt: Field = {
  name: 'alt',
  type: 'checkbox',
  label: 'Tinted background',
  defaultValue: false,
}
const card = (extra: Field[] = []): Field => ({
  name: 'items',
  type: 'array',
  admin: { initCollapsed: true },
  fields: [img(), text('title'), { name: 'text', type: 'textarea' }, url(), ...extra],
})

export const DHero: Block = {
  slug: 'dHero',
  interfaceName: 'DHeroBlock',
  labels: { singular: 'Hero (redesign)', plural: 'Heroes (redesign)' },
  fields: [
    style([
      ['Home (tall, animated fire or photo)', 'home'],
      ['Page (photo, breadcrumbs)', 'page'],
    ], 'page'),
    text('eyebrow'),
    area('heading', 'The page H1. Press Enter for a line break.'),
    area('subline', 'Optional line under the heading (home hero). Press Enter for a line break.'),
    text('breadcrumbLabel', 'Last breadcrumb label (defaults to the page title).'),
    {
      name: 'background',
      type: 'select',
      defaultValue: 'image',
      options: [
        { label: 'Photo', value: 'image' },
        { label: 'Animated fire', value: 'fire' },
      ],
    },
    img('image', 'Background photo.'),
    text('imagePosition', 'CSS background position, e.g. "center" or "70% center".'),
    {
      type: 'row',
      fields: [
        {
          name: 'textColor',
          type: 'select',
          defaultValue: 'dark',
          options: [
            { label: 'Dark text', value: 'dark' },
            { label: 'White text', value: 'light' },
          ],
        },
        { name: 'overlay', type: 'checkbox', label: 'Tint the photo behind the text', defaultValue: false },
        {
          name: 'firstStep',
          type: 'select',
          label: '"Help me choose" first step',
          defaultValue: 'default',
          options: [
            { label: 'As in Site settings', value: 'default' },
            { label: 'Image tiles', value: 'tiles' },
            { label: 'Dropdown', value: 'dropdown' },
          ],
        },
      ],
    },

    {
      type: 'row',
      fields: [
        { name: 'showRating', type: 'checkbox', defaultValue: true, label: 'Google rating pill' },
        { name: 'showHelpMeChoose', type: 'checkbox', defaultValue: true, label: 'Form panel' },
        {
          name: 'panel',
          type: 'select',
          label: 'Form panel',
          defaultValue: 'helpMeChoose',
          options: [
            { label: '"Help me choose" (Site settings → Redesign)', value: 'helpMeChoose' },
            { label: 'Online estimate: fire type tiles (Online estimate settings)', value: 'estimate' },
          ],
          admin: { condition: (_, sibling) => Boolean(sibling?.showHelpMeChoose) },
        },
      ],
    },
  ],
}

export const DReviews: Block = {
  slug: 'dReviews',
  interfaceName: 'DReviewsBlock',
  labels: { singular: 'Reviews + trust strip (redesign)', plural: 'Reviews (redesign)' },
  fields: [
    text('eyebrow', 'Small line above the heading (also shown when no review is visible).'),
    text('heading'),
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
      admin: { description: 'Leave empty to show the first three reviews.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'showAllLink', type: 'checkbox', defaultValue: true, label: '"Read all reviews on Google" link' },
        { name: 'showTrust', type: 'checkbox', defaultValue: true, label: 'Trust strip (Site settings)' },
      ],
    },
    link({ name: 'link', label: 'Link under the reviews' }),
  ],
}

export const DTrust: Block = {
  slug: 'dTrust',
  interfaceName: 'DTrustBlock',
  labels: { singular: 'Trust strip (redesign)', plural: 'Trust strips (redesign)' },
  fields: [{ name: 'note', type: 'ui', admin: { components: { Field: '/components/admin/Note#SettingsNote' } } }],
}

export const DCards: Block = {
  slug: 'dCards',
  interfaceName: 'DCardsBlock',
  labels: { singular: 'Cards (redesign)', plural: 'Cards (redesign)' },
  fields: [
    style([
      ['Home: large category tiles (2 per row)', 'homeCats'],
      ['Home: style cards with caption (3 per row)', 'homeStyles'],
      ['Benefit cards (white, 4 per row)', 'benefits'],
      ['Range cards with text (4 per row)', 'range'],
    ]),
    alt,
    text('heading'),
    area('intro', 'Optional line under the heading.'),
    card(),
  ],
}

export const DBrands: Block = {
  slug: 'dBrands',
  interfaceName: 'DBrandsBlock',
  labels: { singular: 'Brand logos + help bar (redesign)', plural: 'Brand logos (redesign)' },
  fields: [
    area('heading'),
    {
      name: 'logos',
      type: 'array',
      fields: [
        img(),
        url(),
        {
          name: 'height',
          type: 'number',
          min: 12,
          max: 120,
          admin: { description: 'Logo height in pixels in the logo row, to balance logos of different shapes. Empty: 44.' },
        },
      ],
    },
    link({ name: 'link', label: 'Button' }),
    { name: 'helpTitle', type: 'text', admin: { description: 'Old help bar under the logos. Leave empty for the new layout (one row of logos with an underlined link).' } },
    { name: 'helpText', type: 'textarea' },
    link({ name: 'helpLink', label: 'Help bar button' }),
  ],
}

export const DProjects: Block = {
  slug: 'dProjects',
  interfaceName: 'DProjectsBlock',
  labels: { singular: 'Projects (redesign)', plural: 'Projects (redesign)' },
  fields: [
    style([
      ['Home (cards, then the DIY SOS panel)', 'home'],
      ['Band (heading, buttons, dark project panel, cards)', 'band'],
    ]),
    text('heading'),
    linkArray('links', 'Buttons', 2),
    text('panelEyebrow'),
    text('panelTitle'),
    url('panelUrl'),
    rich('panelText'),
    link({ name: 'panelLink', label: 'Panel button' }),
    card(),
  ],
}

export const DQuote: Block = {
  slug: 'dQuote',
  interfaceName: 'DQuoteBlock',
  labels: { singular: 'Quote form panel (redesign)', plural: 'Quote form panels (redesign)' },
  fields: [
    {
      name: 'note',
      type: 'ui',
      admin: { components: { Field: '/components/admin/Note#SettingsNote' } },
    },
    area('heading', 'Leave empty to use Site settings → Quote form.'),
    { name: 'text', type: 'textarea' },
    { name: 'form', type: 'relationship', relationTo: 'forms' },
    text('footnote', 'Small line under the form. Leave empty to use Site settings → Quote form → Note.'),
  ],
}

export const DFeature: Block = {
  slug: 'dFeature',
  interfaceName: 'DFeatureBlock',
  labels: { singular: 'Feature card (image + text, redesign)', plural: 'Feature cards (redesign)' },
  fields: [
    style([
      ['Home (image left, large heading)', 'home'],
      ['Card', 'card'],
    ], 'card'),
    alt,
    img(),
    area('heading'),
    rich('content'),
    text('hoursTitle'),
    { name: 'hours', type: 'array', fields: [{ type: 'row', fields: [text('label'), text('value')] }] },
    linkArray('links', 'Buttons', 2),
  ],
}

export const DSteps: Block = {
  slug: 'dSteps',
  interfaceName: 'DStepsBlock',
  labels: { singular: 'Numbered columns (redesign)', plural: 'Numbered columns (redesign)' },
  fields: [
    style([
      ['Home: "From first ideas…" (3 columns)', 'home'],
      ['Why choose us (textured background)', 'why'],
    ], 'why'),
    text('heading'),
    { name: 'intro', type: 'textarea' },
    { name: 'items', type: 'array', fields: [text('title'), { name: 'text', type: 'textarea' }] },
  ],
}

export const DTimeline: Block = {
  slug: 'dTimeline',
  interfaceName: 'DTimelineBlock',
  labels: { singular: 'Process timeline + dark panel (redesign)', plural: 'Process timelines (redesign)' },
  fields: [
    text('heading'),
    { name: 'intro', type: 'textarea' },
    { name: 'items', type: 'array', fields: [text('title'), { name: 'text', type: 'textarea' }] },
    text('panelTitle'),
    rich('panelContent', 'Panel text (lists show as gold check bullets)'),
    link({ name: 'panelLink', label: 'Panel button' }),
  ],
}

export const DStory: Block = {
  slug: 'dStory',
  interfaceName: 'DStoryBlock',
  labels: { singular: 'Story + numbered steps (redesign)', plural: 'Stories (redesign)' },
  fields: [
    text('heading'),
    { name: 'lead', type: 'textarea' },
    link({ name: 'link', label: 'Button' }),
    { name: 'items', type: 'array', fields: [{ name: 'text', type: 'textarea' }] },
  ],
}

export const DRange: Block = {
  slug: 'dRange',
  interfaceName: 'DRangeBlock',
  labels: { singular: 'Range: intro, side panel and cards (redesign)', plural: 'Ranges (redesign)' },
  fields: [
    {
      name: 'cardStyle',
      type: 'select',
      defaultValue: 'cats',
      options: [
        { label: 'Image + title tiles (3 per row)', value: 'cats' },
        { label: 'White cards with text (4 per row)', value: 'pcards' },
      ],
    },
    text('heading'),
    { name: 'lead', type: 'textarea' },
    text('asideTitle'),
    { name: 'asideText', type: 'textarea' },
    { name: 'pills', type: 'array', fields: [{ type: 'row', fields: [text('label'), url()] }] },
    img('asideImage'),
    rich('asideContent', 'Text under the side image'),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [img(), text('title'), rich('text'), url()],
    },
    {
      name: 'showEstimate',
      type: 'checkbox',
      label: 'Online estimate band under the cards (replaces the help bar)',
      defaultValue: false,
    },
    text('helpTitle'),
    { name: 'helpText', type: 'textarea' },
    link({ name: 'helpLink', label: 'Help bar button' }),
  ],
}

export const DShowroom: Block = {
  slug: 'dShowroom',
  interfaceName: 'DShowroomBlock',
  labels: { singular: 'Showroom / contact cards (redesign)', plural: 'Showrooms (redesign)' },
  fields: [
    style([
      ['Home (photo, directions, areas list)', 'home'],
      ['Photo or map + info cards', 'flow'],
    ], 'flow'),
    alt,
    text('heading'),
    { name: 'intro', type: 'textarea' },
    img('image', 'Photo, or the map illustration.'),
    url('mapUrl'),
    link({ name: 'link', label: 'Button (home layout)' }),
    {
      name: 'cards',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        text('title'),
        rich('content'),
        { name: 'hours', type: 'array', fields: [{ type: 'row', fields: [text('label'), text('value')] }] },
        { name: 'links', type: 'array', fields: [{ type: 'row', fields: [text('label'), url()] }] },
        { name: 'linksStyle', type: 'select', defaultValue: 'inline', options: [{ label: 'Inline', value: 'inline' }, { label: 'Two-column list', value: 'list' }] },
        link({ name: 'link', label: 'Text link' }),
        link({ name: 'button', label: 'Button' }),
      ],
    },
    text('chipsTitle'),
    { name: 'chips', type: 'array', fields: [{ type: 'row', fields: [text('label'), url()] }] },
    text('areasTitle'),
    { name: 'areas', type: 'array', fields: [{ type: 'row', fields: [text('label'), url()] }] },
    rich('note'),
  ],
}

export const DFaq: Block = {
  slug: 'dFaq',
  interfaceName: 'DFaqBlock',
  labels: { singular: 'FAQs (redesign)', plural: 'FAQs (redesign)' },
  fields: [
    style([
      ['Home', 'home'],
      ['Page', 'flow'],
    ], 'flow'),
    area('heading'),
    img(),
    text('imagePosition'),
    {
      name: 'questions',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [{ name: 'question', type: 'text', required: true }, rich('answer')],
    },
  ],
}

export const DBlog: Block = {
  slug: 'dBlog',
  interfaceName: 'DBlogBlock',
  labels: { singular: 'Latest blog posts (redesign)', plural: 'Latest blog posts (redesign)' },
  fields: [text('heading')],
}

export const DInstagram: Block = {
  slug: 'dInstagram',
  interfaceName: 'DInstagramBlock',
  labels: { singular: 'Instagram strip (redesign)', plural: 'Instagram strips (redesign)' },
  fields: [text('heading', 'Images and handle come from Site settings → Blog & Instagram.')],
}

export const DEstimate: Block = {
  slug: 'dEstimate',
  interfaceName: 'DEstimateBlock',
  labels: { singular: 'Online estimate band + trust strip (redesign)', plural: 'Online estimate bands (redesign)' },
  fields: [
    {
      name: 'note',
      type: 'ui',
      admin: { components: { Field: '/components/admin/Note#EstimateNote' } },
    },
    { name: 'showTrust', type: 'checkbox', defaultValue: true, label: 'Trust strip under the band (Site settings)' },
  ],
}

export const DPanel: Block = {
  slug: 'dPanel',
  interfaceName: 'DPanelBlock',
  labels: { singular: 'Feature panel (DIY SOS, redesign)', plural: 'Feature panels (redesign)' },
  fields: [text('eyebrow'), text('title'), url(), rich('text'), link({ name: 'link', label: 'Link' })],
}

export const designBlocks: Block[] = [
  DHero,
  DReviews,
  DTrust,
  DCards,
  DBrands,
  DProjects,
  DQuote,
  DFeature,
  DSteps,
  DTimeline,
  DStory,
  DRange,
  DShowroom,
  DFaq,
  DBlog,
  DInstagram,
  DEstimate,
  DPanel,
]
