/**
 * Convert scraped page data (scrape.py output) to the CMS's stored shape WITHOUT touching the
 * database: every `*_html` field becomes Lexical rich text; images stay as { $media: url, alt }
 * markers (inline images become upload nodes with a marker value) for a migration to resolve.
 *
 *   IN=path/to/scraped.json OUT=src/migrations/data/x.json npm run payload -- run scripts/import/to-lexical.ts
 */
import crypto from 'crypto'
import fs from 'fs'

import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'

const IN = process.env.IN
const OUT = process.env.OUT
if (!IN || !OUT) throw new Error('Set IN and OUT')

const editorConfig = await editorConfigFactory.default({ config: await config })
const hex = () => crypto.randomBytes(12).toString('hex')

const fragment = (html: string) => {
  if (!html.trim()) return []
  return (convertHTMLToLexical({ editorConfig, html, JSDOM }).root.children || []) as Record<string, unknown>[]
}

function htmlToLexical(html: string | null | undefined) {
  if (!html || (!html.replace(/<[^>]+>/g, '').trim() && !/<img|<iframe/.test(html))) return null
  const body = new JSDOM(`<body>${html}</body>`).window.document.body
  for (const el of Array.from(body.querySelectorAll('img, iframe'))) {
    let top: Element = el
    while (top.parentElement && top.parentElement !== body) top = top.parentElement
    if (top !== el) top.after(el)
  }
  const out: Record<string, unknown>[] = []
  let buffer = ''
  const flush = () => {
    out.push(...fragment(buffer))
    buffer = ''
  }
  for (const node of Array.from(body.childNodes)) {
    if (node.nodeType === 3) {
      if (node.textContent?.trim()) buffer += `<p>${node.textContent}</p>`
      continue
    }
    if (node.nodeType !== 1) continue
    const el = node as Element
    const tag = el.tagName.toLowerCase()
    if (tag === 'img') {
      flush()
      out.push({ type: 'upload', version: 3, format: '', id: hex(), fields: null, relationTo: 'media', value: { $media: el.getAttribute('src'), alt: el.getAttribute('alt') || '' } })
    } else if (tag === 'iframe') {
      flush()
      const src = el.getAttribute('src') || ''
      if (/youtube|youtu\.be/.test(src)) out.push({ type: 'block', version: 2, format: '', fields: { id: hex(), blockName: '', blockType: 'youtube', url: src } })
    } else buffer += el.outerHTML
  }
  flush()
  if (!out.length) return null
  return { root: { type: 'root', version: 1, format: '', indent: 0, direction: null, children: out } }
}

const convert = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(convert)
  if (!v || typeof v !== 'object') return v
  const o = v as Record<string, unknown>
  if ('$media' in o) return o
  const out: Record<string, unknown> = {}
  for (const [k, x] of Object.entries(o)) {
    if (k.endsWith('_html')) {
      const lex = htmlToLexical(x as string)
      if (lex) out[k.slice(0, -5)] = lex
    } else if (x !== null && x !== undefined) out[k] = convert(x)
  }
  return out
}

fs.writeFileSync(OUT, JSON.stringify(convert(JSON.parse(fs.readFileSync(IN, 'utf8')))))
console.log(`wrote ${OUT}`)
process.exit(0)
