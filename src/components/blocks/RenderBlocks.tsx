import type { Page, Setting } from '@/payload-types'

import { Carousel } from './Carousel'
import { Columns } from './Columns'
import { Faqs } from './FaqsSection'
import { Appointment, ContactDetails, ContactForm, FormBlock } from './Forms'
import { Gallery } from './Gallery'
import { Hero, PageHeader } from './Heroes'
import { LogoStrip } from './LogoStrip'
import * as D from '@/components/design/blocks'
import { Reviews } from './Reviews'
import {
  CallToAction,
  DisplayImage,
  InfoBlock,
  LinkList,
  LocationShowroom,
  MapEmbed,
  TextBlock,
  TwoColumn,
  TwoColumnRepeater,
  Video,
} from './Sections'
import type { Crumb } from './shared'

type Block = NonNullable<Page['layout']>[number]

export function RenderBlocks({
  blocks,
  crumbs = [],
  settings,
  title = '',
  design,
  swapHero,
  template,
}: {
  blocks?: Block[] | null
  crumbs?: Crumb[]
  settings: Setting
  title?: string
  /** Redesign pages: no rich-text wrapper styles around the design markup. */
  design?: boolean
  /** Location pages: small H1 with the place name, eyebrow text in display type. */
  swapHero?: boolean
  /** The page's design template (e.g. main for the home page). */
  template?: string | null
}) {
  if (!blocks?.length) return null
  const ctx: D.Ctx = { settings, crumbs, title, swapHero, template }
  const out = blocks.map((block, i) => {
        const key = block.id || `${block.blockType}-${i}`
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} crumbs={crumbs} settings={settings} />
          case 'pageHeader':
            return <PageHeader key={key} block={block} crumbs={crumbs} ctx={design ? undefined : ctx} />
          case 'textBlock':
            return <TextBlock key={key} block={block} />
          case 'columns':
            return <Columns key={key} block={block} />
          case 'displayImage':
            return <DisplayImage key={key} block={block} />
          case 'callToAction':
            return <CallToAction key={key} block={block} />
          case 'carousel':
            return <Carousel key={key} block={block} />
          case 'twoColumn':
            return <TwoColumn key={key} block={block} />
          case 'twoColumnRepeater':
            return <TwoColumnRepeater key={key} block={block} />
          case 'gallery':
            return <Gallery key={key} block={block} />
          case 'infoBlock':
            return <InfoBlock key={key} block={block} />
          case 'reviews':
            return <Reviews key={key} block={block} />
          case 'faqs':
            return <Faqs key={key} block={block} />
          case 'formBlock':
            return <FormBlock key={key} block={block} />
          case 'locationShowroom':
            return <LocationShowroom key={key} block={block} settings={settings} />
          case 'map':
            return <MapEmbed key={key} block={block} />
          case 'video':
            return <Video key={key} block={block} />
          case 'linkList':
            return <LinkList key={key} block={block} />
          case 'contactForm':
            return <ContactForm key={key} block={block} />
          case 'contactDetails':
            return <ContactDetails key={key} block={block} settings={settings} />
          case 'appointment':
            return <Appointment key={key} block={block} settings={settings} />
          case 'logoStrip':
            return <LogoStrip key={key} block={block} />
          case 'dHero':
            return <D.DHero key={key} block={block} ctx={ctx} />
          case 'dReviews':
            return <D.DReviews key={key} block={block} ctx={ctx} />
          case 'dTrust':
            return <D.TrustFlow key={key} settings={settings} />
          case 'dCards':
            return <D.DCards key={key} block={block} />
          case 'dBrands':
            return <D.DBrands key={key} block={block} />
          case 'dProjects':
            return <D.DProjects key={key} block={block} />
          case 'dQuote':
            return <D.DQuote key={key} block={block} ctx={ctx} />
          case 'dFeature':
            return <D.DFeature key={key} block={block} />
          case 'dSteps':
            return <D.DSteps key={key} block={block} />
          case 'dTimeline':
            return <D.DTimeline key={key} block={block} />
          case 'dStory':
            return <D.DStory key={key} block={block} />
          case 'dRange':
            return <D.DRange key={key} block={block} ctx={ctx} />
          case 'dEstimate':
            return <D.DEstimate key={key} block={block} ctx={ctx} />
          case 'dPanel':
            return <D.DPanel key={key} block={block} />
          case 'dShowroom':
            return <D.DShowroom key={key} block={block} ctx={ctx} />
          case 'dFaq':
            return <D.DFaq key={key} block={block} />
          case 'dBlog':
            return <D.DBlog key={key} block={block} ctx={ctx} />
          case 'dInstagram':
            return <D.DInstagram key={key} block={block} ctx={ctx} />
          default:
            return null
        }
      })
  return design ? <>{out}</> : <div className="flexible-content">{out}</div>
}
