/**
 * Copy, images and links from the designer's templates (Main, Services, Location, About,
 * Contact, BlogHub, BlogPost). `npm run design:build` converts the HTML snippets to Lexical
 * and writes src/migrations/data/design-content.json, which the data migration loads.
 *
 * Markers resolved later:
 *   { $html }      rich text (converted at build time)
 *   { $media }     a file in public/design/home, uploaded to Media by the migration
 *   { $existing }  an image already on the site (see migration)
 *   { $form }      a form-builder form created by the migration
 */

const link = (url: string, label = '') => ({ type: 'custom', url, label, newTab: false })
const btn = (url: string, label: string) => ({ link: link(url, label) })
const m = ($media: string) => ({ $media })
const ex = ($existing: string) => ({ $existing })
const h = ($html: string) => ({ $html })
const form = ($form: string) => ({ $form })

const REVIEWS_URL = 'https://www.google.com/search?q=Burning+Desires+Fulwood+Preston+reviews'
const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Burning+Desires+137-141+Garstang+Road+Fulwood+Preston+PR2+3EB'

/** Alt text for each design image (the design's own alt where it has one). */
export const mediaAlt: Record<string, string> = {
  'logo-black.svg': 'Burning Desires',
  'logo-white.svg': 'Burning Desires',
  'hero-services.jpg': 'Sage green living room with a white fireplace surround and an inset gas fire',
  'hero-location.jpg': 'Double-sided gas fire in a dark column between a lounge and dining room',
  'hero-about.jpg': 'Linear gas fire in a warm, softly lit lounge with a curved sofa',
  'mediawall-stone.jpg': 'Wall-mounted gas fire in a dark stone feature wall',
  'cat-gas.jpg': 'Gazco Sheraton gas stove in a limestone mantel',
  'cat-electric.jpg': 'Inset fire in a white surround against a taupe wall',
  'cat-bio.jpg': 'Freestanding stove with soapstone sides',
  'cat-wood.jpg': 'Wood-burning stove set into a dark media wall with log stores',
  'logo-kalfire.png': 'Kalfire',
  'logo-gazco.png': 'Gazco',
  'logo-tru.png': 'TRU',
  'proj1.jpg': 'Three-sided gas fire in a pale grey chimney column',
  'proj2.jpg': 'Wood-burning stove and log basket in a traditional sitting room',
  'proj3.jpg': 'Long linear gas fire beneath a TV in a media wall',
  'proj4.jpg': 'Freestanding stove with soapstone sides beside a picture window',
  'style-period.jpg': 'Traditional sitting room with a period fireplace',
  'style-contemporary.jpg': 'Contemporary lounge with a linear gas fire beneath a TV',
  'style-mediawall.jpg': 'Media wall with an inset fire in a calm neutral lounge',
  'bespoke.jpg': 'Kalfire corner gas fire in a white chimney breast beside lit alcove shelving',
  'showroom2.jpg': 'Inset gas fire in a warm, softly lit lounge with curved sofas',
  'faq2.jpg': 'Inset wood-burning stove in a charcoal media wall with log stores either side',
  'gas-stove-green.jpg': 'Gazco gas stove in a green chimney recess with a white floating mantel',
  'gas-marble.jpg': 'Black-framed gas fire set into a white marble chimney breast between dark shelving',
  'double-sided-column.jpg': 'Linear double-sided gas fire in a white panelled column between kitchen and hallway',
  'range-electric.jpg': 'Three-sided electric fire in a white chimney breast against a green wall',
  'stove-suspended.jpg': 'Suspended round wood-burning stove in a lounge with autumn woodland views',
  'range-bioethanol.jpg': 'Freestanding stove with soapstone sides beside a picture window',
  'teal-surround.jpg': 'White fireplace surround with an inset gas fire against a teal wall',
  'wood-insert.jpg': 'Double-sided wood-burning insert above a log store in a dining room',
  '32840664ad9c84a5e8367565d846621c.webp': 'Kalfire gas fire in a dark feature wall in a Manchester home',
  'f2234756d4cf58bbb07f3ed4dcfa3c64.webp': 'Media wall with an inset log-effect fire beneath a wall-mounted TV in a neutral living room',
  '1e463130f563b71edc5c65d17c7b0129.jpg': 'Cast iron stove set in a classic white fireplace surround',
  '52dfedee1d317db461fc21615bb61aea.jpg': 'Long electric fire with a log-effect fuel bed',
  '2f0f8b8228775100fca860bd27c37dfc.jpg': 'Wood-burning stove',
  'e0463bc2a529c2734d61b8fd63377360.jpg': 'Bioethanol fire',
  '0d139717f52749fe635ba6996b0dff1e.jpg': 'Kalfire gas fire in a dark feature wall in a Manchester home',
  'map-fulwood.svg': 'Map showing Burning Desires on Garstang Road (A6), Fulwood, Preston',
  'gas-safe.png': 'Gas Safe registered',
  'hetas.png': 'HETAS registered',
  'google.svg': '4.0 out of 5 on Google',
  'r-gas.jpg': 'Gas fire',
  'r-wood.jpg': 'Wood-burning stove',
  'r-electric.jpg': 'Electric fire',
  'r-media.jpg': 'Media wall',
  'r-bio.jpg': 'Bio-ethanol fire',
}

/** Alt text for site images reused by the design that have none yet. */
export const existingAlt: Record<string, string> = {
  manchesterWhere: 'Rooftops of Manchester city centre',
  contactChester: 'Cream fireplace suite with a log fuel bed in a bright living room',
}

const reviews = (heading: string) => ({ blockType: 'dReviews', heading, showAllLink: true, showTrust: true })
const quote = { blockType: 'dQuote' }
const blog = { blockType: 'dBlog', heading: 'Latest from the blog' }
const instagram = { blockType: 'dInstagram', heading: 'Follow us on Instagram' }
const hero = (o: Record<string, unknown>) => ({ blockType: 'dHero', style: 'page', showRating: true, showHelpMeChoose: true, background: 'image', ...o })
const address = h('<p>137–141 Garstang Road<br>Fulwood, Preston PR2 3EB</p>')
const hours = h('<p>Monday to Friday 9am–5pm<br>Saturday 9am–4pm<br>Sunday closed</p>')
const directions = link(MAP_URL, 'Get directions')
const projectCards = [
  { image: m('proj1.jpg'), title: 'Three-sided gas fires, Gilpin Hotel', text: 'Five Lake District spa lodges, one seamless look', url: '/projects/gilpin-hotel' },
  { image: m('proj2.jpg'), title: 'Period fireplace restoration, Lancashire Hall', text: 'Fireplace, chimney and stove works for a Grade I listed country house', url: '/projects/lancashire-hall' },
  { image: m('proj3.jpg'), title: 'Five fires, one Manchester home', text: 'Kalfire and Gazco gas fires, from living room to garden office', url: '/projects/manchester-residential-project' },
  { image: m('proj4.jpg'), title: 'Lakeside home refurbishment, Windermere', text: 'From the living room to the boathouse', url: '/projects/lakes-residential-project' },
]

/* ------------------------------------------------------------------ Home (Main.dc.html) */

const homeLayout = [
  { blockType: 'dHero', style: 'home', background: 'fire', eyebrow: 'Preston’s fireplace and stoves', heading: 'Fireplaces that\ntransform your\nhome', showRating: true, showHelpMeChoose: true },
  reviews('Hear from our fireplace customers'),
  {
    blockType: 'dCards',
    style: 'homeCats',
    heading: 'Fireplaces and stoves for every home',
    items: [
      { image: m('cat-gas.jpg'), title: 'Gas fireplaces', url: '/gas-fires' },
      { image: m('cat-electric.jpg'), title: 'Electric fireplaces', url: '/electric-fires' },
      { image: m('cat-bio.jpg'), title: 'Bioethanol fires', url: '/bioethanol-fires' },
      { image: m('cat-wood.jpg'), title: 'Wood-burning stoves', url: '/stoves' },
    ],
  },
  {
    blockType: 'dBrands',
    heading: 'Explore our\nbrands',
    logos: [
      { image: m('logo-kalfire.png'), url: '/brands/kalfire' },
      { image: m('logo-gazco.png'), url: '/brands/stovax-gazco' },
      { image: m('logo-tru.png'), url: '/brands' },
    ],
    link: link('/brands', 'Discover our brands'),
    helpTitle: 'Can you help me choose the right fireplace for my home?',
    helpText: 'Yes. We’ll guide you through the options based on your space, layout, lifestyle and design preferences, with clear, honest advice at every step.',
    helpLink: link('/contact-us', 'Request a price'),
  },
  {
    blockType: 'dProjects',
    style: 'home',
    heading: 'Projects',
    links: [btn('/projects', 'All projects')],
    items: projectCards,
    panelEyebrow: 'As seen on BBC One',
    panelTitle: 'DIY SOS',
    panelUrl: '/projects/diy-sos-freckleton',
    panelText: h('<p>Burning Desires Limited was chosen by DIY SOS to design and install a new <a href="/stoves">wood-burning stove</a> and fireplace surround as part of a full home renovation.</p>'),
    panelLink: link('/contact-us', 'Request a price'),
  },
  {
    blockType: 'dCards',
    style: 'homeStyles',
    heading: 'Which fireplace style will suit my home?',
    items: [
      { image: m('style-period.jpg'), title: 'Period character', text: 'Lancashire Hall · Grade I listed restoration', url: '/projects/lancashire-hall' },
      { image: m('style-contemporary.jpg'), title: 'Contemporary living', text: 'Manchester home · five fires, Kalfire & Gazco', url: '/projects/manchester-residential-project' },
      { image: m('style-mediawall.jpg'), title: 'Media wall inspiration', text: 'Explore the possibilities at our Preston showroom', url: '/media-wall-fireplace' },
    ],
  },
  quote,
  {
    blockType: 'dFeature',
    style: 'home',
    image: m('bespoke.jpg'),
    heading: 'Fireplaces in Preston,\ndesigned for you',
    content: h(
      '<p>Every fireplace is installed for your space, style, and how you want your home to feel. The focus is always on creating something that looks right, fits naturally, and feels considered.</p><p>Whether you already know what you want or need help choosing the perfect piece, our team of experts is on hand to help.</p>',
    ),
    links: [btn('/contact-us', 'Request a price'), btn('/projects', 'Discover our projects')],
  },
  {
    blockType: 'dSteps',
    style: 'home',
    heading: 'From first ideas to your fitted fire',
    intro: 'Our in-house team handles your installation from survey to final checks.',
    items: [
      { title: 'Showroom visit or home survey', text: 'Explore the range in Fulwood, Preston, or discuss a home survey so the team can understand your room and installation.' },
      { title: 'Design and quote', text: 'Choose the right fire and finish for your home, then review your quote and the proposed work before proceeding.' },
      { title: 'Install and certification', text: 'Our in-house team fits your fire and completes the final checks. The relevant certification and handover depend on your appliance.' },
    ],
  },
  {
    blockType: 'dShowroom',
    style: 'home',
    heading: 'Visit our Preston fireplace showroom',
    intro: 'Our showroom is at 137–141 Garstang Road, Fulwood, Preston PR2 3EB, open Monday to Friday 9am–5pm and Saturday 9am–4pm.',
    image: m('showroom2.jpg'),
    link: directions,
    cards: [
      { title: 'Address', content: address, link: directions },
      { title: 'Opening hours', content: hours },
    ],
    areasTitle: 'Areas we serve',
    areas: [
      ['Manchester', '/locations/manchester'],
      ['Cheshire', '/locations/cheshire'],
      ['Lancashire', '/locations/lancashire'],
      ['West Yorkshire', '/locations/west-yorkshire'],
      ['Alderley Edge', '/locations/alderley-edge'],
      ['Blackburn', '/locations/blackburn'],
      ['Bradford', '/locations/bradford'],
      ['Chester', '/locations/chester'],
      ['Crewe', '/locations/crewe'],
      ['Didsbury', '/locations/didsbury'],
      ['Cheadle Hulme', '/locations/cheadle-hulme'],
      ['Gatley', '/locations/gatley'],
      ['Hale', '/locations/hale'],
      ['Halifax', '/locations/halifax'],
      ['Huddersfield', '/locations/huddersfield'],
      ['Knutsford', '/locations/knutsford'],
      ['Lancaster', '/locations/lancaster'],
      ['Oldham', '/locations/oldham'],
      ['Prestbury', '/locations/prestbury'],
      ['Stockport', '/locations/stockport'],
      ['Tarporley', '/locations/tarporley'],
      ['Warrington', '/locations/warrington'],
      ['Wilmslow', '/locations/wilmslow'],
      ['Worsley', '/locations/worsley'],
    ].map(([label, url]) => ({ label, url })),
    note: h('<p>If your project is further out, call us on <a href="tel:+441772716375">01772 716375</a> to check.</p>'),
  },
  {
    blockType: 'dFaq',
    style: 'home',
    heading: 'Frequently asked\nquestions',
    image: m('faq2.jpg'),
    questions: [
      [
        'What types of fireplaces do you offer in Preston?',
        '<p>We offer a wide range of fireplaces to suit different homes, styles, and budgets. This includes:</p><ul><li><a href="/electric-fires">Electric fires</a></li><li><a href="/bioethanol-fires">Bioethanol fires</a></li><li><a href="/gas-fires">Gas fires</a></li><li><a href="/stoves">Wood-burning stoves</a></li><li><a href="/media-wall-fireplace">Media walls</a></li></ul><p>along with bespoke surrounds. Each option is selected to balance design, comfort, and practicality.</p>',
      ],
      [
        'Do you provide installation services?',
        '<p>Yes. We supply and install every fireplace and stove ourselves, from the initial survey and preparation work to the final fitting, so you don’t need to arrange separate trades. Gas fires are fitted by Gas Safe registered engineers and <a href="/stoves">wood burning stoves</a> by HETAS-registered installers. Supply-only is also available.</p>',
      ],
      [
        'Can you help me choose the right fireplace for my home?',
        '<p>Yes. We’ll guide you through the options based on your space, layout, lifestyle and design preferences, with clear, honest advice at every step. You can also compare fires and stoves side by side at <a href="/contact-us">our Fulwood showroom</a> before you decide.</p>',
      ],
      [
        'Are your fireplaces energy efficient?',
        '<p>Most modern fires are efficient, though the exact level depends on the type. <a href="/electric-fires">Electric fires</a> turn almost all the electricity they use into heat, while modern gas fires and wood burning stoves are far more efficient than older models. We’ll help you choose an option that balances comfort, efficiency and design.</p>',
      ],
      [
        'Do I need a chimney for a new fireplace?',
        '<p>Not always. Electric and <a href="/bioethanol-fires">bioethanol fires</a> need no chimney or flue, which makes them a good option for modern homes and apartments. Gas fires and wood burning stoves usually need a chimney or flue, though balanced flue gas fires and twin-wall flue systems can work without one. We confirm the options during the initial survey.</p>',
      ],
      [
        'How long does installation typically take?',
        '<p>Installation times depend on the type of fire and the work involved. Simple electric fire installations can often be completed in a day, while gas fires, stoves needing a new flue, and bespoke projects take longer. We give you clear timescales before work starts, so you know exactly what to expect.</p>',
      ],
      [
        'Do you offer custom fireplace designs?',
        '<p>Yes. We specialise in bespoke fireplaces, from custom surrounds and tailored sizing to complete feature installations such as <a href="/media-wall-fireplace">media walls</a>, as well as restoring period fireplaces. Each project is designed around your space and style, for better proportions and a more considered finish.</p>',
      ],
      [
        'What fireplace brands do you supply?',
        '<p>We work with a carefully selected range of trusted fireplace brands known for quality, performance, and design. These include:</p><ul><li><a href="/brands/british-fires">British Fires</a></li><li><a href="/brands/planika">Planika</a></li><li><a href="/brands/chesneys">Chesneys</a></li><li><a href="/brands/kalfire">Kalfire</a></li><li><a href="/brands/dik-geurts">Dik Geurts</a></li><li><a href="/brands/elgin-hall">Elgin &amp; Hall</a></li><li><a href="/brands/stovax-gazco">Stovax &amp; Gazco</a></li><li><a href="/brands/spartherm">Spartherm</a></li><li><a href="/brands/penman-collection">Penman Collection</a></li><li><a href="/brands/solution-fires">Solution Fires</a></li><li><a href="/brands/neverdark">Neverdark</a></li><li><a href="/brands/termatech">Termatech</a></li><li><a href="/brands/evonic">Evonic</a></li></ul>',
      ],
      [
        'How often should I service my fireplace?',
        '<p><a href="/gas-fires">Gas fires</a> should be serviced once a year by a Gas Safe registered engineer. Wood burning stoves also need an annual service, and the chimney should be swept at least once a year, or more often if you burn wood regularly. Electric and bioethanol fires need minimal maintenance, which we can advise on during installation.</p>',
      ],
      [
        'Which areas do you cover?',
        '<p>We install fireplaces and stoves <a href="/locations/manchester">across the North West</a>, including Lancashire, Greater Manchester, Cheshire and West Yorkshire, from our showroom in Fulwood, Preston. If your project is further afield, call us on <a href="tel:+441772716375">01772 716375</a> to check.</p>',
      ],
    ].map(([question, answer]) => ({ question, answer: h(answer) })),
  },
  blog,
  instagram,
]

/* ------------------------------------------------------------------ Gas fires (Services.dc.html) */

const gasLayout = [
  hero({
    eyebrow: 'Gas fires supplied and installed in Preston',
    heading: 'Gas fires in Preston',
    breadcrumbLabel: 'Gas fires in Preston',
    image: m('hero-services.jpg'),
    imagePosition: '70% center',
  }),
  reviews('Hear from our gas fire customers'),
  {
    blockType: 'dRange',
    cardStyle: 'cats',
    heading: 'What types of gas fires do we offer?',
    lead: 'The main types of gas fire are inset, frameless, tunnel and wall-mounted, along with gas stoves for a more traditional look. The right type depends on your chimney or flue, the style you want and how much building work you’re happy with.',
    asideTitle: 'What gas fire brands do we supply?',
    asideText: 'We supply and install gas fires from leading British and European makers, so you can choose anything from a traditional inset fire to a frameless or tunnel design for a contemporary home.',
    pills: [
      { label: 'Gazco', url: '/brands/stovax-gazco' },
      { label: 'Kalfire', url: '/brands/kalfire' },
      { label: 'Elgin & Hall', url: '/brands/elgin-hall' },
      { label: 'Chesneys', url: '/brands/chesneys' },
    ],
    asideImage: m('gas-stove-green.jpg'),
    asideContent: h('<p>Every brand we stock is on working display in our Preston showroom, so you can compare flames, finishes and controls side by side before you decide.</p>'),
    items: [
      { image: m('style-mediawall.jpg'), title: 'Frameless Gas Fires', url: '/gas-fires/frameless-gas-fires' },
      { image: m('gas-marble.jpg'), title: 'Inset Gas Fires', url: '/gas-fires/inset-gas-fires' },
      { image: m('style-contemporary.jpg'), title: 'Modern Gas Fireplaces', url: '/gas-fires/modern-gas-fireplaces' },
      { image: m('proj1.jpg'), title: 'Three-Sided Gas Fires', url: '/gas-fires/three-sided-gas-fires' },
      { image: m('double-sided-column.jpg'), title: 'Tunnel Gas Fires', url: '/gas-fires/tunnel-gas-fires' },
      { image: m('mediawall-stone.jpg'), title: 'Wall-mounted Gas Fireplaces', url: '/gas-fires/wall-mounted-gas-fireplaces' },
    ],
    helpTitle: 'Can I have a gas fire without a chimney?',
    helpText: 'Yes. Balanced flue and powered flue gas fires vent through an outside wall, so they don’t need a chimney.',
    helpLink: link('/contact-us', 'Request a price'),
  },
  {
    blockType: 'dCards',
    style: 'benefits',
    alt: true,
    heading: 'What are the benefits of gas fires?',
    intro: 'Gas fires combine the look and warmth of a real flame with modern efficiency, simple control, and flexible installation, making them a practical and stylish choice for many homes.',
    items: [
      { image: m('gas-marble.jpg'), title: 'Realistic flames & instant warmth', text: 'Gas fires deliver realistic flames and instant heat at the touch of a button. Enjoy the look of a real flame with consistent, controllable warmth – perfect for comfortable everyday heating without waiting for the room to warm up.' },
      { image: m('cat-gas.jpg'), title: 'Simple controls & ease of use', text: 'Designed for convenience, many gas fires feature remote controls or thermostatic settings. This makes temperature changes quick and easy, giving you reliable, straightforward control over your heating with minimal effort.' },
      { image: m('style-mediawall.jpg'), title: 'Efficient & low maintenance', text: 'Gas fires provide efficient heat output while keeping maintenance low. With no fuel to store or ash to clean, day-to-day upkeep is minimal, and most systems only require simple annual servicing to stay safe and efficient.' },
      { image: m('double-sided-column.jpg'), title: 'Versatile styles & installations', text: 'Available in a wide range of styles, gas fires suit both traditional and modern homes. Options exist for properties with or without chimneys, making them a flexible choice for living rooms and open-plan spaces alike.' },
    ],
  },
  {
    blockType: 'dSteps',
    style: 'why',
    heading: 'Why choose us for a gas fire installation?',
    intro: 'We handle every gas fire installation in-house, from survey and supply to fitting and safety checks, so you deal with one team throughout. All gas work is carried out by Gas Safe registered engineers.',
    items: [
      { title: 'Gas Safe registered', text: 'Every gas fire is connected, tested and commissioned by Gas Safe registered engineers.' },
      { title: 'Expert craftsmanship', text: 'Every fire is fitted and finished by skilled installers, with the detail checked before we leave.' },
      { title: 'Everything in-house', text: 'We handle survey, supply and installation ourselves, so there’s no need to bring anyone else in.' },
      { title: 'Live showroom displays', text: 'Compare gas fires burning side by side at our Preston showroom before you decide.' },
      { title: 'Lasting support', text: 'Advice on servicing and care continues long after your fire is installed.' },
    ],
  },
  {
    blockType: 'dTimeline',
    heading: 'How our gas fire installation works',
    intro: 'Our gas fire installation runs in four stages, from the first consultation to aftercare, with one specialist company handling every step whether you’re replacing an old fire or planning something new.',
    items: [
      { title: 'Free consultation & space review', text: 'We start with a conversation about your room, any existing fire and the look you want. We’ll talk through layout, flame styles and controls, and check whether your home uses a conventional flue, balanced flue or another system.' },
      { title: 'Gas fire selection & recommendations', text: 'Once we understand your space, we recommend the gas fires that suit it, from a simple inset replacement to a wall-mounted or multi-sided design. Every recommendation is based on how you use the room and what will work safely in your home.' },
      { title: 'Gas Safe installation', text: 'Gas Safe registered engineers connect, position and ventilate your fire, then test and commission it before they leave. The work is planned in advance, so each stage happens in the right order.' },
      { title: 'Handover & aftercare', text: 'We walk you through how your fire works and how to care for it, including when it needs servicing. If questions come up later, we’re still here to help.' },
    ],
    panelTitle: 'Gas Safe installation across the North West',
    panelContent: h(
      '<p>Every gas fire we install across the North West is fitted by Gas Safe registered engineers, following Gas Safe Register guidance and the <a href="https://www.legislation.gov.uk/uksi/1998/2451/contents">Gas Safety (Installation and Use) Regulations</a>. Each installation is planned carefully and fully tested before handover, so you can be confident your fire is fitted safely and in line with current UK standards.</p><p><strong>What our gas fire installation service includes:</strong></p><ul><li>Safe gas connections and system checks</li><li>Correct positioning and ventilation</li><li>Secure fitting for inset and wall-mounted fires</li><li>Compliance with safety regulations and manufacturer guidance</li></ul>',
    ),
    panelLink: link('/contact-us', 'Request a price'),
  },
  {
    blockType: 'dCards',
    style: 'range',
    alt: true,
    heading: 'What other fires do we install?',
    intro: 'We supply and install five types of fire across the North West, with survey, fitting and aftercare handled by our own team.',
    items: [
      { image: m('range-electric.jpg'), title: 'Electric fires', text: 'Inset, wall-mounted and media wall electric fire designs, with no chimney or flue needed.', url: '/electric-fires' },
      { image: m('stove-suspended.jpg'), title: 'Wood burning stoves', text: 'Multi-fuel and wood-burning stoves, fitted by HETAS-registered installers.', url: '/stoves' },
      { image: m('range-bioethanol.jpg'), title: 'Bioethanol fires', text: 'A real flame from a variety of leading bioethanol fire makers, with no chimney, flue or gas supply needed.', url: '/bioethanol-fires' },
      { image: m('mediawall-stone.jpg'), title: 'Media walls', text: 'Media walls designed around electric, gas or bioethanol fires.', url: '/media-wall-fireplace' },
    ],
  },
  {
    blockType: 'dShowroom',
    style: 'flow',
    heading: 'Visit our Preston gas fire showroom',
    intro: 'Our showroom is at 137–141 Garstang Road, Fulwood, Preston PR2 3EB, open Monday to Friday 9am–5pm and Saturday 9am–4pm.',
    image: m('teal-surround.jpg'),
    cards: [
      { title: 'Address', content: address, link: directions },
      { title: 'Opening hours', content: hours },
      { content: h('<p>Every gas fire brand we stock is on working display, so you can see the flames, compare styles and controls, and talk through your chimney or flue with our team.</p>'), button: link('/contact-us', 'Request a price') },
    ],
    chipsTitle: 'Our Gas Safe registered engineers install gas fires across:',
    chips: [
      { label: 'Lancashire', url: '/locations/lancashire' },
      { label: 'Greater Manchester', url: '/locations/manchester' },
      { label: 'Cheshire', url: '/locations/cheshire' },
      { label: 'West Yorkshire', url: '/locations/west-yorkshire' },
    ],
    note: h('<p>If your project is further out, call us on <a href="tel:01772974287"><strong>01772 974287</strong></a> to check.</p>'),
  },
  {
    blockType: 'dFaq',
    style: 'flow',
    heading: 'Gas fires FAQs',
    image: m('gas-marble.jpg'),
    questions: [
      ['What is a gas fire, and how does it work?', '<p>A gas fire uses natural gas or LPG to produce real flames and heat at the touch of a button. It connects to your home’s gas supply and gives you the look and warmth of a traditional fire, without the effort of lighting or maintaining a solid fuel fire. Modern gas fires produce natural-looking flames with reliable, controllable heat.</p>'],
      ['Can I have a gas fire without a chimney?', '<p>Yes. Balanced flue and powered flue gas fires vent through an outside wall, so they don’t need a chimney. A balanced flue fire needs to sit on or near an external wall, while a powered flue model can sit further away. If neither option suits your home, an electric fire may be a better choice, as it needs no flue at all.</p>'],
      ['Are gas fires safe to use?', '<p>Yes, gas fires are very safe when installed and maintained properly. Installation should always be carried out by Gas Safe-registered engineers, and fires should be serviced regularly. Modern gas fires also include built-in safety features designed to shut the fire off if anything isn’t working as it should.</p>'],
      ['How efficient are gas fires?', '<p>Modern gas fires are far more efficient than older models. Many models deliver consistent heat while keeping running costs sensible. Efficiency varies depending on the model and installation type, but gas fires are often chosen for their balance of warmth, control, and everyday practicality.</p>'],
      ['Can I replace an existing fire with a gas fire?', '<p>In many cases, yes. Gas fires are commonly used to replace older gas, electric, or solid fuel fires. Whether this is possible depends on the existing fireplace opening, flue, and room layout, but replacing an older fire with a modern gas option is a popular way to improve your home’s efficiency and style.</p>'],
      ['What types of gas fires do you stock?', '<p>We stock a wide range of gas fires to suit different interiors, room layouts and installation requirements. Our range includes frameless gas fires, inset gas fires and modern gas fireplaces, alongside more distinctive options such as three-sided gas fires, tunnel gas fires and wall-mounted gas fireplaces.</p><p>With a variety of sizes, finishes and configurations available, you can choose a gas fire that works as anything from a subtle built-in feature to a striking focal point within the room.</p>'],
      ['Does Burning Desires install gas fires outside Preston?', '<p>Yes. Burning Desires supplies and installs gas fires across the North West, including Lancashire, Greater Manchester and Cheshire, as well as the Lake District. The showroom is in Preston, and coverage for projects further afield depends on the location and scope of the work.</p>'],
      ['Which flue do I need for a gas fire?', '<p>The type of flue you need for a gas fire depends on your home’s existing chimney or flue.</p><ul><li>A conventional flue uses an existing chimney and suits the widest choice of traditional fires.</li><li>A balanced flue vents through an external wall via a sealed pipe, so no chimney is needed.</li><li>A powered flue uses a fan to vent through an outside wall, so the fire can sit further from it.</li></ul><p>Our survey confirms which will work.</p>'],
      ['How often should a gas fire be serviced?', '<p>Gas fires should be serviced once a year by a Gas Safe registered engineer. An annual service checks that the fire is burning safely and efficiently, that the flue is clear and working, and that there are no gas leaks. Many manufacturers also require annual servicing to keep the warranty valid.</p>'],
    ].map(([question, answer]) => ({ question, answer: h(answer) })),
  },
  quote,
  blog,
]

/* ------------------------------------------------------------------ Manchester (Location.dc.html) */

const manchesterLayout = [
  hero({
    eyebrow: 'Fireplace supply and installation',
    heading: 'Fireplaces Manchester',
    breadcrumbLabel: 'Fireplaces Manchester',
    image: m('hero-location.jpg'),
    textColor: 'light',
    overlay: true,
    firstStep: 'tiles',
  }),
  {
    blockType: 'dFeature',
    style: 'card',
    alt: true,
    image: m('32840664ad9c84a5e8367565d846621c.webp'),
    heading: 'Manchester’s fireplace specialists for 35 years',
    content: h(
      '<p>Burning Desires has supplied and installed fireplaces in Manchester homes since 1991, from Didsbury and Cheadle Hulme to Worsley, Stockport and Oldham.</p><ul><li>We offer every type of fire under one roof, including gas, electric and bioethanol, along with bespoke media walls, stoves, and surrounds.</li><li>After your home survey, one in-house team handles supply, installation and aftercare, so you won’t need to juggle any other trades.</li><li>Not sure which fire suits your home? Compare more than 70 working fires side by side, with expert advice from the team at our Preston fireplaces showroom.</li></ul>',
    ),
    links: [btn('/contact-us', 'Request a price'), btn('/contact-us', 'Visit the showroom')],
  },
  reviews('Hear from our Manchester customers'),
  {
    blockType: 'dRange',
    cardStyle: 'pcards',
    heading: 'Which type of fireplace suits your Manchester home?',
    lead: 'The right fire for a Manchester home depends on whether it has a chimney, a gas supply and, in a flat, what the building allows. Greater Manchester’s housing runs from Victorian villas to converted mills, so the answer varies more than most people expect.',
    asideTitle: 'Media walls and fireplace surrounds in Manchester',
    asideText: 'We design and build bespoke media walls and fit fireplace surrounds throughout Manchester, each one planned around the room and the fire it holds.',
    asideImage: m('f2234756d4cf58bbb07f3ed4dcfa3c64.webp'),
    asideContent: h(
      '<p>A <a href="/media-wall-fireplace">media wall</a> brings the fire and the TV into one built-in feature, and usually houses an electric, gas or bioethanol fire. We set the wall depth, fire and screen positions, heat clearance and cable routes at survey, so nothing is built before the specification is confirmed.</p><p>For more traditional rooms, a marble or limestone <a href="/fireplaces-surrounds">fireplace surround</a> frames a gas fire or stove. Where an original period fireplace survives, our restoration specialist can bring it back into use.</p>',
    ),
    items: [
      { image: m('1e463130f563b71edc5c65d17c7b0129.jpg'), title: 'Gas fires for Victorian and Edwardian homes', text: h('<p>Most homes of this era still have their chimney breasts, which suit a gas fire set within a period surround. High ceilings and cornicing give room for a generous opening without the fire looking lost.</p>') },
      { image: m('52dfedee1d317db461fc21615bb61aea.jpg'), title: 'Electric fires for homes without chimneys', text: h('<p>Many newer homes in Greater Manchester have no chimney, which makes an <a href="/electric-fires">electric fireplace</a> the simplest choice. It needs no flue or gas supply, so it suits new-build estates and city-centre homes, and fits neatly within a media wall.</p>') },
      { image: m('2f0f8b8228775100fca860bd27c37dfc.jpg'), title: 'Wood-burning stoves for 1930s and post-war semis', text: h('<p>A chimney breast makes these 20th-century homes well suited to a <a href="/stoves">wood-burning stove</a>, adding character and charm to established homes.</p>') },
      { image: m('e0463bc2a529c2734d61b8fd63377360.jpg'), title: 'Bioethanol fires for apartments & conversions', text: h('<p>A <a href="/bioethanol-fires">bioethanol fire</a> needs no chimney, flue, gas or electrical connection, which suits flats and mill conversions where none of those are available.</p>') },
    ],
  },
  {
    blockType: 'dShowroom',
    style: 'flow',
    alt: true,
    heading: 'Where do we install fireplaces in Manchester?',
    intro: 'We install fireplaces across Greater Manchester and the surrounding areas, including:',
    image: m('0d139717f52749fe635ba6996b0dff1e.jpg'),
    cards: [
      {
        title: 'Greater Manchester',
        content: h('<p>If your property sits outside these areas, we can confirm coverage when you <a href="/contact-us"><strong>get in touch</strong></a>.</p>'),
        linksStyle: 'list',
        links: [
          { label: 'Cheadle Hulme', url: '/locations/cheadle-hulme' },
          { label: 'Didsbury', url: '/locations/didsbury' },
          { label: 'Gatley', url: '/locations/gatley' },
          { label: 'Oldham', url: '/locations/oldham' },
          { label: 'Stockport', url: '/locations/stockport' },
          { label: 'Wigan', url: '' },
          { label: 'Worsley', url: '/locations/worsley' },
        ],
      },
    ],
  },
  {
    blockType: 'dTimeline',
    heading: 'How does fireplace installation in Manchester work?',
    intro: 'Every Manchester fireplace installation runs from showroom visit to aftercare, and one in-house team manages all of them.',
    items: [
      { title: 'Showroom visit', text: 'Start at our Preston showroom, where you can compare dozens of working fires side by side and talk through your room. If you already know what you want, we can go straight to a home survey.' },
      { title: 'Home survey & quote', text: 'We visit your Manchester home to measure the room and check the chimney, gas supply, power and ventilation, then send a written, no-obligation quote.' },
      { title: 'Professional installation', text: 'Our Gas Safe and HETAS-registered installers handle every part of the job, including gas and electrical connections. Where a builder or designer is already involved, we coordinate with them on site.' },
      { title: 'Aftercare & support', text: 'Your fire is covered by the manufacturer’s warranty and our own service guarantee, and our in-house specialists remain on hand once the job is finished.' },
    ],
    panelTitle: 'How do we keep fireplace installations safe?',
    panelContent: h(
      '<p>Every fireplace installation is carried out by our registered installers to Building Regulations and the manufacturer’s instructions, so your fire works as it should and your warranty stays valid.</p><ul><li>Gas fires are fitted and commissioned by Gas Safe registered engineers.</li><li>Stoves and chimney liners are installed by HETAS registered installers.</li><li>Electric fires are connected in line with <a href="https://www.gov.uk/government/publications/electrical-safety-approved-document-p">Part P of the Building Regulations</a>.</li><li>Every installation is checked for safe clearances, ventilation and secure fixing before handover.</li></ul>',
    ),
    panelLink: link('/contact-us', 'Request a price'),
  },
  {
    blockType: 'dProjects',
    style: 'band',
    heading: 'Our projects',
    links: [btn('/contact-us', 'Request a price'), btn('/projects', 'All projects')],
    panelTitle: 'Manchester fireplace project',
    panelUrl: '/projects/manchester-residential-project',
    panelText: h(
      '<p>This large Manchester home was being fully refurbished, and each space needed a fire suited to how it would be used, from open-plan living areas to a quiet study and a basement conversion.</p><p>We installed two Kalfire gas fires in the main living areas, a Gazco gas fire in the study and a Kalfire room divider fire as the centrepiece of the new basement bar and gym. A wood-burning stove in the garden office keeps it usable all year round.</p>',
    ),
    panelLink: link('/contact-us', 'Request a price'),
    items: projectCards,
  },
  {
    blockType: 'dShowroom',
    style: 'flow',
    heading: 'Find your fireplace at our Preston showroom',
    intro: 'Our Preston showroom has more than 70 working displays, including gas, electric, wood-burning and bioethanol fires, media walls and surrounds, so you can compare flames, widths and finishes side by side. We’re on Garstang Road in Fulwood, about an hour from Manchester via the M61.',
    image: m('double-sided-column.jpg'),
    cards: [
      { title: 'Address', content: address, link: directions },
      { title: 'Opening hours', content: hours },
      { content: h('<p>Once you’ve chosen, we’ll visit for a home survey and provide a no-obligation quote. Call us on <a href="tel:+441772716375"><strong>01772 716375</strong></a> if you have any questions.</p>'), button: link('/contact-us', 'Request a price') },
    ],
  },
  {
    blockType: 'dFaq',
    style: 'flow',
    heading: 'Fireplaces Manchester FAQs',
    image: m('wood-insert.jpg'),
    imagePosition: '38% center',
    questions: [
      ['Does Burning Desires install fireplaces across Greater Manchester?', '<p>Burning Desires installs fireplaces across all of Greater Manchester, including the city of Manchester and boroughs such as Stockport, Trafford, Salford, Oldham and Wigan.</p>'],
      ['Do I need a separate builder to install a fireplace?', '<p>You don’t need a separate builder to install a fireplace if you use a full-service installer that handles the building work, chimney lining and gas or electrical connections. Burning Desires’ in-house installers cover every stage and manage the whole project. If a builder is already on site for a wider renovation, the installation is coordinated with them.</p>'],
      ['Can you have a fireplace in a flat in Manchester?', '<p>Most Manchester flats can have a fireplace, usually an electric or bioethanol fire, because neither needs a chimney or gas supply. Most apartment buildings require approval from the management company or freeholder before any fire is fitted, and some leases restrict open-flame fires such as bioethanol, so check the lease before choosing a model.</p>'],
      ['Do you need planning permission to install a fireplace?', '<p>Most fireplace installations don’t need planning permission, but listed buildings usually need listed building consent and a new external flue may need permission in a conservation area. Wood burners and gas fires must still meet Building Regulations, which a HETAS- or Gas Safe-registered installer can self-certify. Checking with the local council before work starts avoids delays.</p>'],
    ].map(([question, answer]) => ({ question, answer: h(answer) })),
  },
  quote,
]

/* ------------------------------------------------------------------ About (About.dc.html) */

const aboutLayout = [
  hero({ eyebrow: 'Family business since 1991', heading: 'About Burning Desires', breadcrumbLabel: 'About Burning Desires', image: m('hero-about.jpg') }),
  {
    blockType: 'dStory',
    heading: 'Our story',
    lead: 'At Burning Desires, we take a fully integrated approach to fireplace design and installation. From the first conversation to the final fitting, everything is handled by one team. What does this mean for you? No juggling multiple installers, quotes, and lead times.',
    link: link('/contact-us', 'Request a price'),
    items: [
      { text: 'Once we understand your space, how it’s used, and what you want to achieve, we’ll recommend options that genuinely suit the setting. After a visit to your property, you’ll receive a clear, detailed quote and straightforward guidance on every element – from the fire itself to surrounds, hearths, beams, mantels, chambers, and finishing details.' },
      { text: 'Our service covers far more than installation alone. We manage removals, rebuilding work, bespoke fireplace construction, media walls, and associated electrical and plastering work, keeping you informed throughout with clear lead times and a well-managed plan.' },
      { text: 'All installations are carried out by experienced Gas Safe and HETAS-certified engineers. Once complete, we make sure everything is working as it should and provide the relevant certification, so you can enjoy your fireplace for years to come. It’s a complete end-to-end service, delivered by an experienced team you can trust.' },
    ],
  },
  {
    blockType: 'dFeature',
    style: 'card',
    alt: true,
    image: ex('aboutHeritage'),
    heading: 'From heritage properties to modern living spaces',
    content: h('<p>Every fireplace is installed for your space, style, and how you want your home to feel. The focus is always on creating something that looks right, fits naturally, and feels considered.</p>'),
    links: [btn('/contact-us', 'Request a price'), btn('tel:+441772716375', '01772 716375')],
  },
  {
    blockType: 'dSteps',
    style: 'why',
    heading: 'Why choose Burning Desires for your fireplace project?',
    items: [
      { title: 'Craftsmanship guaranteed', text: 'Expertly crafted fireplaces and stoves, finished by skilled professionals' },
      { title: 'Responsibly designed', text: 'Sustainable materials and efficient performance are always prioritised' },
      { title: 'Bespoke solutions', text: 'Everything is done with your distinct space and style in mind' },
      { title: 'Built to last', text: 'Top-quality materials and finishes that you can rely on for years to come' },
    ],
  },
  reviews('Hear from our fireplace customers'),
  quote,
  blog,
  instagram,
]

/* ------------------------------------------------------------------ Contact (Contact.dc.html) */

const contactLayout = [
  hero({ eyebrow: 'Get in touch', heading: 'We’re here\nto help!', breadcrumbLabel: 'Contact us', image: m('mediawall-stone.jpg') }),
  {
    blockType: 'dShowroom',
    style: 'flow',
    heading: 'Contact details and showroom',
    intro: 'Our showroom is at 137–141 Garstang Road, Fulwood, Preston PR2 3EB, open Monday to Friday 9am–5pm and Saturday 9am–4pm.',
    image: m('map-fulwood.svg'),
    mapUrl: MAP_URL,
    cards: [
      { title: 'Contact us', content: h('<p><a href="tel:+441772716375"><strong>01772 716375</strong></a></p>'), link: link('mailto:sales@burningdesires.co.uk', 'sales@burningdesires.co.uk') },
      {
        title: 'Visit us',
        content: h('<p>137–141 Garstang Road, Fulwood, Preston, Lancs PR2 3EB</p>'),
        hours: [
          { label: 'Monday to Friday', value: '9am–5pm' },
          { label: 'Saturday', value: '9am–4pm' },
          { label: 'Sunday', value: 'Closed' },
        ],
        link: directions,
      },
      {
        title: 'Follow us',
        links: [
          { label: 'Facebook', url: 'https://www.facebook.com/burningdesireslimitedpreston/' },
          { label: 'Instagram', url: 'https://www.instagram.com/burningdesiresltd/' },
        ],
      },
    ],
  },
  reviews('Hear from our fireplace customers'),
  {
    blockType: 'dFeature',
    style: 'card',
    image: ex('contactChester'),
    heading: 'Visit us in Chester',
    content: h('<p>See a selected range of our fires at our display inside Chattels Furniture, Chester.</p><p><strong>Chattels Furniture</strong><br>42 City Rd, Chester CH1 3AE<br><a href="tel:01244322280">01244 322280</a></p>'),
    hoursTitle: 'Opening hours',
    hours: [
      { label: 'Monday – Tuesday', value: 'Closed' },
      { label: 'Tuesday – Saturday', value: '10 am – 5 pm' },
      { label: 'Sunday', value: 'Closed' },
    ],
  },
  quote,
]

/* ------------------------------------------------------------------ Blog post (BlogPost.dc.html) */

const postContent = h(
  [
    '<p>Who doesn’t love a <a href="/stoves">wood burning stove</a>? The chance to cosy up in front of a real flame.</p>',
    '<p>Well way back in February 2020, the government announced that it would be introducing a ban on the sale of wet wood and house coal as part of its Environment Bill. This was introduced in February 2021. Of course, this led to a number of people, fuelled (pardon the pun) by the media, leaping to the conclusion that they could no longer use their wood burning stoves. So, we thought we’d put the record straight. After all, wood-burning stoves remain a popular choice here at Burning Desires.</p>',
    '<h2>What is wet wood?</h2>',
    '<p>Wet wood is also known as unseasoned wood, or green wood. You’ll often find it in small, netted bags outside garages. It contains moisture which, when burned, emits harmful particles of air pollution (PM2.5). It can also damage chimneys by creating more tar and soot which build up within the chimney breast.</p>',
    '<h2>Why was the ban introduced?</h2>',
    '<p>In a nutshell, the government would like the public to move to “cleaner alternatives”. Plans for the ban were first announced in 2018 as wood burning stoves and coal fires are the largest source of the pollutant PM2.5, small particles of air pollution which can make their way into the body’s lungs and blood. It has been identified by the World Health Organisation as the most harmful air pollutant for human health.</p>',
    '<h2>What measures are being taken?</h2>',
    '<ul><li>Sales of bagged traditional house coal were phased out by February 2021</li><li>Sale of loose house coal direct to customers to end in 2023</li><li>Sales of wet wood less than 2m3 to be phased out by February 2021</li><li>Wet wood in greater volumes to be sold with advice on drying it before use</li><li>Solid fuel manufacturers will need to demonstrate that they have a very low sulphur content, emitting only a small amount of smoke</li></ul>',
    '<p>However, this does not mean that wood or multi-fuel stoves are being banned.</p>',
    '<h2>The solution</h2>',
    '<p>Consumers are being encouraged to use dry or seasoned wood. This is wood which has either been left to dry naturally (i.e. left for a at least twelve months in a dry place), or wood which has been kiln-dried. These types of wood have a moisture content of 20% or less, burn more efficiently and more cleanly. In turn, this generates more heat, lower flue maintenance requirements (although we still advise that you have your chimney swept at least once a year) and, of course, fewer health concerns.</p>',
    '<p>Wood briquettes are another option. These are briquettes which have been manufactured using dry sawdust or woodchips.</p>',
    '<h2>What does it mean for you?</h2>',
    '<p>For many, nothing beats a traditional <a href="/stoves">wood burning stove</a>. The cosy warmth, the nostalgic glow; in short, the heartbeat of the room.</p>',
    '<p>We stock a wide range of stoves, with options to appeal to those with traditional tastes and to those who would prefer a more contemporary look.</p>',
    '<p>Our friendly team will be more than happy to discuss your requirements and to advise you of the various options when it comes to which fuel to use.</p>',
    '<blockquote>The days of the roaring fire at the heart of the family home are far from over.</blockquote>',
  ].join(''),
)

/* ------------------------------------------------------------------ Everything */

export const content = {
  pages: [
    { path: '/', template: 'main', layout: homeLayout },
    { path: '/gas-fires', template: 'services', layout: gasLayout },
    { path: '/about', template: 'about', layout: aboutLayout },
    { path: '/contact-us', template: 'contact', layout: contactLayout },
  ],
  locations: [{ slug: 'manchester', template: 'location', layout: manchesterLayout }],
  posts: [
    {
      slug: 'what-to-burn-on-your-log-burning-stove',
      excerpt:
        'Who doesn’t love a wood burning stove? The chance to cosy up in front of a real flame. Well way back in February 2020, the government announced that it would be introducing a ban on the sale of wet wood and house coal as part of its […]',
      content: postContent,
      sidebarCard: { image: ex('postStove'), title: 'Wood-burning stoves', text: 'Multi-fuel and wood-burning stoves, fitted by HETAS-registered installers.', url: '/stoves' },
    },
    {
      slug: 'official-kalfire-dealer',
      excerpt:
        'Did you know that we are an official Kalfire dealer, one of only a handful across the UK? Established in 1981 by Dutch couple, Mr and Mrs van Melick, Kalfire has become one of the leading manufacturers in electric fires and wood-burning stoves. The company continues to set […]',
    },
    {
      slug: 'electric-fires-and-fireplaces-of-the-future',
      excerpt:
        'We are thrilled to be able to share with you some of the electric fires and fireplaces of the future, a brand new generation of fireplaces. Our Preston-based showroom features the latest models from iconic brands such as British Fires and Kalfire, products which combine ultra-realistic flame technology, style […]',
    },
  ],
  reviews: [
    { id: 1, name: 'Mathew', date: '2026-10-28T12:00:00.000Z', content: 'Burning Desires fireplaces transformed my living space into a cozy retreat. Stylish designs exceeded my expectations.' },
    { id: 2, name: 'Samantha', date: '2026-11-01T12:00:00.000Z', content: 'Burning Desires transformed my space with their exquisite design. Highly recommend.' },
    { id: 3, name: 'Daryl', date: '2026-11-01T12:00:00.000Z', content: 'I recently made my first purchase from Burning Desires, and I must say, the experience exceeded all my expectations!' },
  ],
  forms: {
    quote: {
      title: 'Quote request',
      submitButtonLabel: 'Request a price',
      fields: [
        { blockType: 'text', name: 'firstName', label: 'First Name', required: true, width: 50 },
        { blockType: 'text', name: 'phone', label: 'Phone Number', required: true, width: 50 },
      ],
      confirmation: h('<p>Thanks, we’ve got your details</p><p>We’ll be in touch with your price.</p>'),
    },
    helpMeChoose: {
      title: 'Help me choose',
      submitButtonLabel: 'Request a price',
      fields: [
        {
          blockType: 'select',
          name: 'fuel',
          label: 'What kind of fire are you looking for?',
          placeholder: 'Choose a fire type',
          required: true,
          options: [
            ['Gas fire', 'gas'],
            ['Wood-burning stove', 'wood'],
            ['Electric fire', 'electric'],
            ['Media wall', 'media'],
            ['Bio-ethanol fire', 'bio'],
            ['Fireplace & surround', 'surround'],
            ['Not sure yet, help me decide', 'unsure'],
          ],
        },
        { blockType: 'select', name: 'chimney', label: 'Do you have a chimney?', required: true, options: [['Yes', 'yes'], ['No', 'no'], ['Not sure', 'unsure']] },
        {
          blockType: 'select',
          name: 'budget',
          label: 'Rough budget, supplied and fitted',
          required: true,
          options: [['Under £2.5k', 'b1'], ['£2.5k–£5k', 'b2'], ['£5k–£10k', 'b3'], ['£10k+', 'b4'], ['Not sure yet', 'b0']],
        },
        { blockType: 'text', name: 'firstName', label: 'First name', required: true },
        { blockType: 'text', name: 'phone', label: 'Phone number', required: true },
        { blockType: 'text', name: 'postcode', label: 'Postcode', required: true },
        { blockType: 'email', name: 'email', label: 'Email address', required: false },
        { blockType: 'select', name: 'nextStep', label: 'What would you like to do next?', defaultValue: 'survey', options: [['Visit the showroom', 'showroom'], ['Book a home survey', 'survey']] },
      ],
      confirmation: h('<p>Thanks, we’ve got your details</p><p>We’ll be in touch with your price.</p>'),
    },
  },
  header: {
    topLinks: [],
    navItems: [
      { label: 'Areas we serve', url: '/locations', style: 'list', children: [['Manchester', '/locations/manchester'], ['Lancashire', '/locations/lancashire'], ['Cheshire', '/locations/cheshire'], ['West Yorkshire', '/locations/west-yorkshire']] },
      { label: 'Brands', url: '/brands', style: 'list', children: [] },
      {
        label: 'Products',
        url: '/products',
        style: 'list',
        children: [
          ['Gas fires', '/gas-fires'],
          ['Electric fireplaces', '/electric-fires'],
          ['Bioethanol fires', '/bioethanol-fires'],
          ['Media wall fireplaces', '/media-wall-fireplace'],
          ['Wood-burning stoves', '/stoves'],
          ['Fireplaces & surrounds', '/fireplaces-surrounds'],
        ],
      },
      { label: 'Projects', url: '/projects', style: 'list', children: [] },
      { label: 'Inspiration', url: '/inspiration', style: 'list', children: [] },
      { label: 'Showroom', url: '/contact-us', style: 'list', children: [['Visit our Preston showroom', '/contact-us'], ['Opening hours & directions', '/contact-us'], ['Book a showroom visit', '/book-a-visit']] },
    ].map((n) => ({ ...n, children: n.children.map(([label, url]) => ({ label, url })) })),
    mobileNav: [
      ['Home', '/'],
      ['Areas we serve', '/locations'],
      ['Products', '/products'],
      ['Brands', '/brands'],
      ['Projects', '/projects'],
      ['Inspiration', '/inspiration'],
      ['Showroom', '/contact-us'],
      ['About us', '/about'],
      ['Blog', '/blog'],
      ['Contact us', '/contact-us'],
    ].map(([label, url]) => ({ label, url })),
    ctaLabel: 'Request a price',
    ctaUrl: '/contact-us',
    mobilePrimaryLabel: 'Book a consultation',
    mobilePrimaryUrl: '/contact-us',
    mobileBar: { callLabel: 'Call', label: 'Book a consultation', url: '/contact-us' },
  },
  footer: {
    tagline: 'Bring comfort home',
    subTagline: 'Where Quality Meets Style',
    menus: [
      {
        title: 'Menu',
        links: [
          ['Products', '/products'],
          ['Shop', '/products'],
          ['Inspiration', '/inspiration'],
          ['Projects', '/projects'],
          ['About us', '/about'],
          ['Blog', '/blog'],
          ['Contact us', '/contact-us'],
        ].map(([label, url]) => ({ label, url })),
      },
      {
        title: 'Quick links',
        links: [
          ['Gas fires', '/gas-fires'],
          ['Electric fireplaces', '/electric-fires'],
          ['Bioethanol fires', '/bioethanol-fires'],
          ['Media wall fireplaces', '/media-wall-fireplace'],
          ['Wood-burning stoves', '/stoves'],
          ['Fireplaces & surrounds', '/fireplaces-surrounds'],
          ['Book a free consultation', '/contact-us'],
        ].map(([label, url]) => ({ label, url })),
      },
    ],
    contactHeading: 'Contact',
    phone: '01772 716375',
    email: 'sales@burningdesires.co.uk',
    address: '137 - 141 Garstang Road\nFulwood,\nPreston, Lancs PR2 3EB',
    hours: [
      { label: 'Mon–Fri', value: '9am–5pm' },
      { label: 'Saturday', value: '9am–4pm' },
      { label: 'Sunday', value: 'Closed' },
    ],
    accreditations: [
      { image: m('gas-safe.png') },
      { image: m('hetas.png') },
      { image: m('google.svg'), url: REVIEWS_URL, stars: true },
    ],
    followHeading: 'Follow us',
    copyright: 'Copyright ©Burning Desires. All Rights Reserved',
  },
  settings: {
    logo: m('logo-black.svg'),
    logoLight: m('logo-white.svg'),
    googleRating: 4,
    googleReviewsUrl: REVIEWS_URL,
    ratingLabel: 'Rated on Google',
    reviewsLinkLabel: 'Read all reviews on',
    trustStrip: [
      { value: 'Gas safe & HETAS', label: 'Registered installers' },
      { value: 'Supply & install', label: 'By in-house engineers' },
      { value: 'FREE', label: 'No-obligation quote', url: '/contact-us' },
      { value: 'BBC DIY SOS', label: 'Featured on the BBC', url: '/projects/diy-sos-freckleton' },
    ],
    helpMeChoose: {
      form: form('helpMeChoose'),
      title: 'Help me choose',
      step2Title: 'Tell us about your home',
      step3Title: 'Where should we send your ideas?',
      nextLabel: 'Next',
      backLabel: 'Back',
      callLabel: 'or call',
      sendAnotherLabel: 'Send another',
      ofLabel: 'of',
      lastStepLabel: 'Last step',
      doneLabel: 'Done',
      firstStep: 'dropdown',
      tileImages: [
        { value: 'gas', image: m('r-gas.jpg') },
        { value: 'wood', image: m('r-wood.jpg') },
        { value: 'electric', image: m('r-electric.jpg') },
        { value: 'media', image: m('r-media.jpg') },
        { value: 'bio', image: m('r-bio.jpg') },
        { value: 'surround', image: m('style-period.jpg') },
      ],
    },
    quote: {
      heading: 'Supplied and installed across\nthe North West',
      text: 'Whether you already know what you want or need help choosing the perfect piece, our team of experts is on hand to help.',
      form: form('quote'),
      callLabel: 'Call',
      note: 'Free, no-obligation quote · Gas Safe & HETAS registered · Family business since 1991',
    },
    areaHero: { eyebrow: 'Fireplace supply and installation', image: m('hero-location.jpg'), showRating: true, showHelpMeChoose: true, textColor: 'light', overlay: true, firstStep: 'tiles' },
    blogEyebrow: 'News and advice',
    blogPageTitle: 'Latest from the blog',
    mapUrl: MAP_URL,
    reviewsHeading: 'Hear from our fireplace customers',
    latestPostsHeading: 'Latest from the blog',
    blog: { heading: 'Blog', allLabel: 'All', readMoreLabel: 'Read more' },
    instagram: { heading: 'Follow us on Instagram', handle: '@BurningDesires', url: 'https://www.instagram.com/burningdesiresltd/' },
  },
}
