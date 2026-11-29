import path from 'path'
import { fileURLToPath } from 'url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { fields as formFields, formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { type Block, buildConfig } from 'payload'
import sharp from 'sharp'

import { authenticated } from './access'
import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Products } from './collections/Products'
import { Locations, Projects } from './collections/Projects'
import { Reviews } from './collections/Reviews'
import { Users } from './collections/Users'
import { editor } from './fields/richText'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { Settings } from './globals/Settings'
import { withRowLabels } from './lib/withRowLabels'
import { migrations } from './migrations'
import { getServerURL } from './lib/serverURL'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = getServerURL()

/** Form builder inputs get an optional placeholder, as on the original forms. */
const withPlaceholder = (block: Block): Block => ({
  ...block,
  fields: [...block.fields, { name: 'placeholder', type: 'text', admin: { description: 'Hint text shown inside the empty input.' } }],
})

export default buildConfig({
  serverURL,
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' – Burning Desires CMS' },
    importMap: { baseDir: path.resolve(dirname) },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: withRowLabels([Pages, Projects, Locations, Products, Posts, Categories, Reviews, Media, Users]),
  globals: withRowLabels([Header, Footer, Settings]),
  editor,
  db: postgresAdapter({
    // DATABASE_URI locally; on Vercel the Neon integration provides POSTGRES_URL / DATABASE_URL (pooled)
    pool: { connectionString: process.env.DATABASE_URI || process.env.POSTGRES_URL || process.env.DATABASE_URL || '' },
    // Local dev pushes schema changes automatically; deployed environments only run the committed migrations.
    push: process.env.NODE_ENV !== 'production' && !process.env.VERCEL,
    prodMigrations: migrations,
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  cors: [serverURL].filter(Boolean),
  plugins: [
    nestedDocsPlugin({
      collections: ['pages'],
      generateLabel: (_, doc) => doc.title as string,
      generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
    }),
    seoPlugin({
      collections: ['pages', 'posts', 'projects', 'locations', 'products'],
      uploadsCollection: 'media',
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'noIndex',
          type: 'checkbox',
          label: 'Hide from search engines (noindex)',
          defaultValue: false,
          admin: { description: 'Use for thank-you pages and other pages that should not appear in Google.' },
        },
      ],
      generateTitle: ({ doc }) => (doc?.title ? `${doc.title} | Burning Desires` : 'Burning Desires'),
      generateURL: ({ doc, collectionSlug }) => {
        if (collectionSlug === 'posts') return `${serverURL}/blog/${doc?.slug}`
        if (collectionSlug === 'projects') return `${serverURL}/projects/${doc?.slug}`
        if (collectionSlug === 'locations') return `${serverURL}/locations/${doc?.slug}`
        if (collectionSlug === 'products') return `${serverURL}/product/${doc?.slug}`
        return `${serverURL}${doc?.path ?? ''}`
      },
    }),
    redirectsPlugin({
      collections: ['pages', 'posts', 'projects', 'locations', 'products'],
      overrides: { admin: { group: 'Site' } },
    }),
    formBuilderPlugin({
      fields: {
        payment: false,
        state: false,
        country: false,
        text: withPlaceholder(formFields.text as Block),
        email: withPlaceholder(formFields.email as Block),
        textarea: withPlaceholder(formFields.textarea as Block),
      },
      formOverrides: {
        admin: { group: 'Forms' },
        access: { read: () => true },
      },
      formSubmissionOverrides: {
        admin: { group: 'Forms' },
        access: {
          read: authenticated,
          update: authenticated,
          delete: authenticated,
        },
      },
    }),
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Same DB schema with or without a Blob token (local dev vs Vercel)
      alwaysInsertFields: true,
      // Upload straight from the browser to Blob, avoiding Vercel's 4.5MB request limit
      clientUploads: true,
      // Serve files straight from the Blob CDN instead of proxying through /api/media
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
