/**
 * Converts scripts/design/content.ts to src/migrations/data/design-content.json
 * (HTML snippets become Lexical rich text). Run: npm run design:build
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'

import { content, existingAlt, mediaAlt } from './content'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const editorConfig = await editorConfigFactory.default({ config: await config })

const walk = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(walk)
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.$html === 'string') return convertHTMLToLexical({ editorConfig, html: o.$html, JSDOM })
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, walk(x)]))
  }
  return v
}

const out = { mediaAlt, existingAlt, ...(walk(content) as object) }
const file = path.resolve(dirname, '../../src/migrations/data/design-content.json')
fs.writeFileSync(file, JSON.stringify(out))
console.log('wrote', file, fs.statSync(file).size, 'bytes')
process.exit(0)
