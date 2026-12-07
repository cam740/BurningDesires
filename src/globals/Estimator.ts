import type { Field, GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * The online estimate: the fire-type tiles (home hero, service heroes, estimate bands) and the
 * full-screen questions they open. Every word the visitor sees is edited here. Answers are sent
 * to the form-builder form picked below, so they appear under Form submissions and use that
 * form's notification emails.
 */

const t = (name: string, defaultValue: string, description?: string): Field => ({
  name,
  type: 'text',
  defaultValue,
  admin: description ? { description } : undefined,
})
const choice = (name: string, label: string, text?: string): Field => ({
  name,
  type: 'group',
  label: false,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', defaultValue: label, label: `${label}: button` },
        ...(text !== undefined ? [{ name: 'text', type: 'text', defaultValue: text, label: `${label}: line under it` } as Field] : []),
      ],
    },
  ],
})
const section = (label: string, fields: Field[], description?: string): Field => ({
  type: 'collapsible',
  label,
  admin: { initCollapsed: true, description },
  fields,
})

const FIRES = [
  { label: 'Gas', value: 'gas' },
  { label: 'Electric', value: 'electric' },
  { label: 'Log burner', value: 'wood' },
  { label: 'Bio-ethanol', value: 'bio' },
]
const TIERS = [
  { label: 'Essential', value: 'essential' },
  { label: 'Mid-range', value: 'mid' },
  { label: 'Statement', value: 'statement' },
]

export const Estimator: GlobalConfig = {
  slug: 'estimator',
  label: 'Online estimate',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      admin: { description: 'The form that stores each estimate request ("Online estimate"). Its Emails tab sets who is notified.' },
    },
    section('Fire type tiles (first question)', [
      t('cardTitle', 'Get an online estimate', 'Title of the hero card and the estimate band.'),
      t('typeQuestion', 'First, choose your fireplace type'),
      {
        name: 'fires',
        type: 'group',
        label: 'Tile labels',
        fields: [
          {
            type: 'row',
            fields: [t('gas', 'Gas'), t('electric', 'Electric'), t('wood', 'Log burner'), t('bio', 'Bio-ethanol')],
          },
        ],
      },
    ]),
    section('Question 2: install or supply only', [
      t('installQuestion', 'Would you like us to install it?'),
      choice('install', 'Supply and install', 'We fit it for you'),
      choice('supplyOnly', 'Supply only', 'You arrange your own installer'),
    ]),
    section('Question 3: quality level', [
      t('tierQuestion', 'Describe your budget'),
      t('tierText', 'Pick the range that feels right. It shapes your estimate.'),
      choice('essential', 'Essential', 'Great value, straightforward fires'),
      choice('mid', 'Mid-range', 'A step up in choice, size and finish'),
      choice('statement', 'Statement', 'Premium, larger, more striking designs'),
    ]),
    section(
      'Question 4: the setting',
      [
        t('settingQuestion', 'What will the fire go in?'),
        choice('mediaWall', 'Media wall', 'A feature wall with the fire built in'),
        choice('surround', 'Surround', 'A frame around the fire'),
        choice('fireOnly', 'Fire only', 'Just the fire, nothing around it'),
        t('newOrExistingQuestion', 'Is it new or existing?', 'Asked after Media wall or Surround.'),
        choice('newMediaWall', 'New media wall', 'We supply and build it'),
        choice('existingMediaWall', 'Existing media wall', 'The wall is already there'),
        choice('newSurround', 'New surround', 'We supply it and fit it'),
        choice('existingSurround', 'Existing surround', 'The surround is already there'),
        t('hearthQuestion', 'Do you have a hearth?', 'Log burners are asked this instead of the setting.'),
        t('hearthText', 'A non-combustible base the stove sits on.'),
      ],
      'Gas, electric and bio-ethanol fires are asked about the setting; log burners about the hearth.',
    ),
    section(
      'Question 5: chimney and flue',
      [
        t('chimneyQuestion', 'Do you have a chimney?'),
        {
          type: 'row',
          fields: [t('yes', 'Yes'), t('no', 'No'), t('notSure', 'Not sure')],
        },
        { name: 'gasNote', type: 'textarea', defaultValue: 'No chimney? No problem. Many gas fires use a balanced flue straight through an outside wall.' },
        { name: 'woodNote', type: 'textarea', defaultValue: 'Most stoves need a flexible liner. We include one in your estimate and confirm at your survey.' },
      ],
      'Only gas fires and log burners with installation are asked this. Electric, bio-ethanol and supply only skip it. Yes, No and Not sure are also the hearth answers.',
    ),
    section('Last question: contact details', [
      t('detailsQuestion', 'Where should we send your estimate?'),
      {
        type: 'row',
        fields: [t('firstNameLabel', 'First name'), t('phoneLabel', 'Phone number'), t('emailLabel', 'Email address')],
      },
      t('submitLabel', 'Get my estimate'),
      t('errorText', 'Something went wrong. Please try again or call us.'),
    ]),
    section('Thank-you screen', [
      t('doneEyebrow', 'Your estimate'),
      t('doneTitle', 'Thanks, we’ve got your details'),
      { name: 'doneText', type: 'textarea', defaultValue: 'We’ll be in touch with your estimate.' },
      t('callTitle', 'Get an accurate quote'),
      t('callText', 'Quickest: call', 'Followed by the phone number from Site settings.'),
      t('bookTitle', 'Book an appointment'),
      t('bookText', 'Home survey or showroom visit'),
      t('bookUrl', '/book-a-visit'),
    ]),
    section('Buttons and progress', [
      {
        type: 'row',
        fields: [t('backLabel', 'Back'), t('closeLabel', 'Close'), t('dialogLabel', 'Online estimate', 'Name of the full-screen panel for screen readers.')],
      },
    ]),
    section(
      'Prices (off for now)',
      [
        {
          name: 'showPrices',
          type: 'checkbox',
          defaultValue: false,
          label: 'Show a price range on the thank-you screen',
          admin: { description: 'Only shown when a price row below matches the fire type and quality level. Until then visitors just get the thank-you message.' },
        },
        t('priceLabel', 'Estimated, supplied and fitted'),
        { name: 'priceNote', type: 'textarea', defaultValue: 'A guide only. We confirm your exact price after a home survey.' },
        {
          name: 'prices',
          type: 'array',
          labels: { singular: 'Price range', plural: 'Price ranges' },
          admin: { description: 'Supplied-and-fitted guide range per fire type and quality level (supply only uses the same rows).' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'fire', type: 'select', required: true, options: FIRES },
                { name: 'tier', type: 'select', required: true, options: TIERS },
                { name: 'low', type: 'number', label: 'From (£)', required: true, min: 0 },
                { name: 'high', type: 'number', label: 'To (£)', required: true, min: 0 },
              ],
            },
          ],
        },
      ],
      'Prices are switched off by the owner for now.',
    ),
  ],
}
