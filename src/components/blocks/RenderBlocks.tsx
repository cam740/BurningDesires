import type { Page, Setting } from '@/payload-types'

import { Carousel } from './Carousel'
import { Columns } from './Columns'
import { Faqs } from './FaqsSection'
import { Appointment, ContactDetails, ContactForm, FormBlock } from './Forms'
import { Gallery } from './Gallery'
import { Hero, PageHeader } from './Heroes'
import { LogoStrip } from './LogoStrip'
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

export function RenderBlocks({ blocks, crumbs = [], settings }: { blocks?: Block[] | null; crumbs?: Crumb[]; settings: Setting }) {
  if (!blocks?.length) return null
  return (
    <div className="flexible-content">
      {blocks.map((block, i) => {
        const key = block.id || `${block.blockType}-${i}`
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} crumbs={crumbs} settings={settings} />
          case 'pageHeader':
            return <PageHeader key={key} block={block} crumbs={crumbs} />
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
            return <LocationShowroom key={key} block={block} />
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
          default:
            return null
        }
      })}
    </div>
  )
}
