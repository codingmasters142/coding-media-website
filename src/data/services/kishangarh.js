// Kishangarh local landing pages (owner, 10 Dec 2026): catalog, website,
// brochure, digital marketing and packaging design for Kishangarh's marble
// and granite trade. Same structure and hooks as the Morbi pages (morbi.js):
// areas, areaServed, own, whereWeWork and pricing.
//
// Coding Media has no office in Kishangarh (the only office is in Sanganer,
// Jaipur), so every page says it serves Kishangarh online from Jaipur. No
// Kishangarh client is named, because none is on the site yet; the portfolio
// shows real work for other clients with honest captions.
//
// Kishangarh facts come from published sources (docs/KISHANGARH_SEO.md):
// RIICO industrial areas Phase I to IV and the RIICO marble mandi area,
// RIICO Industrial Area Silora, Madanganj, Makrana Road and Ajmer Road, and
// Jaipur to Kishangarh on NH-48 (about two hours by road).
//
// Prices come from the parent page's entry in pricing.js, so a Kishangarh
// page always shows the same price as the main service page.
import { industryPage, g, i, f, q, r, P, work, liveSites } from './industries-shared'
import { SERVICE_PRICING, inr } from './pricing'
import { MOCKUPS as M } from '../mockups'
import { CATALOG_PACKAGE } from '../catalogDesign'
import { SITE } from '../site'

const s = (title, text) => ({ title, text })
const mock = (m, title, text) => ({ ...m, title, text })
const pack = (file, alt, title, text) => work(`/portfolio/packaging/${file}.webp`, alt, title, text, 1200, 800)

const PHONE = SITE.phone

// Schema areaServed for every Kishangarh page (schema.js reads s.areaServed).
const KISHANGARH_AREA = [
  { '@type': 'City', name: 'Kishangarh', containedInPlace: { '@type': 'State', name: 'Rajasthan' } },
  { '@type': 'AdministrativeArea', name: 'Ajmer district' },
  { '@type': 'State', name: 'Rajasthan' },
  { '@type': 'Country', name: 'India' },
]

// Local areas section. Same places on each page.
const AREA_ITEMS = [
  i('MapPin', 'Marble Mandi', 'Stone yards and traders in the RIICO marble mandi area.'),
  i('MapPin', 'RIICO Industrial Area, Phase I to IV', 'Gang saw units, processors and stockists across the four phases.'),
  i('MapPin', 'RIICO Industrial Area, Silora', 'Granite, door frame and stone processing units at Silora.'),
  i('MapPin', 'Madanganj', 'Traders, showrooms and offices in Madanganj and the old town.'),
  i('MapPin', 'Makrana Road', 'Marble and granite businesses along the road towards Makrana.'),
  i('MapPin', 'Ajmer Road and NH-48', 'Showrooms and yards on the highway between Kishangarh and Ajmer.'),
]

const areas = (sub) => ({
  t: ['Serving Stone Businesses Across', 'Kishangarh', ''],
  sub,
  items: AREA_ITEMS,
  note: 'Our office is in Jaipur, about two hours from Kishangarh on NH-48. Kishangarh clients work with us on WhatsApp, phone, video calls and email.',
})

const KISHANGARH_INDUSTRIES = {
  indian: i('Diamond', 'Indian marble traders', 'White, green, pink and other Indian marble in slabs and tiles.'),
  imported: i('Airplane', 'Imported marble importers', 'Italian and other imported marble, sold slab by slab.'),
  granite: i('SquaresFour', 'Granite processors', 'Granite slabs, tiles and door frames.'),
  gangsaw: i('Factory', 'Gang saw and processing units', 'Units that cut blocks into slabs and tiles.'),
  handicraft: i('Gift', 'Marble handicraft and temple makers', 'Mandirs, idols, inlay work and gift items.'),
  cnc: i('PencilRuler', 'CNC carving and jali studios', 'Jali, murals, wall panels and engraved stone.'),
  exporters: i('Truck', 'Stone exporters', 'Slabs, tiles and handicrafts for buyers abroad.'),
  minerals: i('Package', 'Mineral and marble powder units', 'Powders and grits sold in bags to industry.'),
}

const IND = (...keys) => keys.map((k) => KISHANGARH_INDUSTRIES[k])

// Same footer group, area and "where we work" line for all five pages.
// "catalog design in Kishangarh" -> "Catalog Design in Kishangarh" for sentence headings.
const titleCase = (t) => t.replace(/\b([a-z])([a-z]*)/g, (w, a, b) => (w === 'in' ? w : a.toUpperCase() + b))
const labels = (lower) => ({ labelIn: titleCase(lower), label: titleCase(lower.replace(' in Kishangarh', '')) })

const kgh = (cat, p) =>
  industryPage(cat, 'kishangarh', {
    areaServed: KISHANGARH_AREA,
    // Breadcrumb Home > Locations > Kishangarh (owner, 10 Dec 2026: "make it location pages").
    location: { name: 'Kishangarh', path: '/locations/kishangarh/' },
    whereWeWork: 'Serving Kishangarh from our Jaipur office, about two hours away, fully online',
    ...labels(p.lower),
    ...p,
  })

const officeQ = q(
  'Do you have an office in Kishangarh?',
  `No. Our office is in Sanganer, Jaipur, about two hours from Kishangarh on NH-48. Kishangarh businesses work with us over WhatsApp, phone, video calls and email. If you would like to meet in person, say so when you enquire. Call or WhatsApp ${PHONE}.`,
)

const CAT = SERVICE_PRICING['tile-sanitaryware-catalog-design']
const WEB = SERVICE_PRICING['website-development']
const BRO = SERVICE_PRICING['brochure-design']
const SEO = SERVICE_PRICING.seo
const PACK = SERVICE_PRICING['packaging-design']

export const KISHANGARH_SERVICES = [
  // 1. Catalog designing services in Kishangarh
  kgh('design', {
    id: 'kishangarh-catalog-design',
    parent: 'catalog-design',
    path: '/catalog-designing-services-kishangarh/',
    name: 'Catalog Designing Services in Kishangarh',
    lower: 'catalog design in Kishangarh',
    faqName: 'marble catalog design in Kishangarh',
    crumb: 'Catalog design in Kishangarh',
    footerLabel: 'Catalog design in Kishangarh',
    icon: 'BookOpen',
    short: 'Marble, granite and stone catalogs for Kishangarh traders, processors and exporters.',
    waTopic: 'a stone catalog for my Kishangarh business',
    ctaLabel: 'Catalog enquiry',
    pricing: {
      ...CAT,
      title: `Catalog Designing Services in Kishangarh | ${inr(CAT.from)}/Page`,
      desc: `Looking for the best catalog design company in Kishangarh? Marble and granite catalogs with finishes and slab sizes, in print and PDF. ${inr(CAT.from)} per page.`,
    },
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    h1: ['', 'Marble Catalog Designing Services', 'in Kishangarh'],
    intro: 'We design marble, granite and stone catalogs for Kishangarh traders and processors: every stone with its finish, slab size and thickness, as a print file and a WhatsApp PDF.',
    points: ['Stone, finish and slab size tables', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Diamond', label: 'Marble and granite' },
      { icon: 'Ruler', label: 'Slab sizes' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/tile-sanitaryware-catalog-design.jpg',
    ogAlt: 'Adarsh Udyog facade panel catalog designed by Coding Media: printed covers',
    about: {
      t: ['What the Best', 'Marble Catalogs in Kishangarh', 'Get Right'],
      sub: 'What a stone catalog has to do, and how we design one.',
      paras: [
        'A builder, architect or dealer who visits the Kishangarh marble market sees hundreds of stones in a day. Your catalog is what they take home to compare. Each stone needs a full slab photo and a close-up of the veining, its name and colour family, the finishes you offer, slab or tile sizes, thickness, and where it suits best: floors, walls, stairs or kitchen tops.',
        'Natural stone changes from lot to lot, so a good marble catalog shows each stone as a type and leaves room for lot photos. Many traders send a short PDF of the current lot on WhatsApp alongside the main catalog. We design both in the same style, so a buyer who calls already knows which stone and finish they want.',
        'Coding Media designs catalogs from Jaipur for clients across India. We have not yet published a catalog for a Kishangarh stone company. The closest work on our site is a building material catalog for Adarsh Udyog, arranged by design style with a specification page.',
      ],
    },
    glanceWhat: 'Catalog design for marble, granite, stone handicraft and other Kishangarh businesses',
    audience: 'Marble and granite traders, processors, importers, exporters and handicraft makers in Kishangarh',
    types: {
      t: ['Stone Catalogs We Design for', 'Kishangarh Businesses', ''],
      sub: 'Pick the format your buyers use. Many traders order a full catalog and a short WhatsApp version together.',
      items: [
        g('Diamond', 'Indian marble catalog', 'Each stone by colour family, with finishes, sizes, thickness and uses.'),
        g('Airplane', 'Imported marble catalog', 'Italian and other imported stones with slab photos and close-ups of the veining.'),
        g('SquaresFour', 'Granite catalog', 'Granite slabs, tiles and door frames by colour, finish and size.'),
        g('FilePdf', 'Lot and stock PDF for WhatsApp', 'A short PDF of the slabs in your yard now, easy to update each week.'),
        g('Gift', 'Handicraft and temple catalog', 'Mandirs, idols and gift items with sizes, codes and packing details.'),
        g('PencilRuler', 'CNC and jali design catalog', 'Jali, mural and panel designs with codes and sizes.'),
      ],
    },
    industriesSub: 'Kishangarh businesses we design catalogs for.',
    industries: {
      t: ['Catalogs for', 'Kishangarh Stone Businesses', ''],
      items: IND('indian', 'imported', 'granite', 'gangsaw', 'handicraft', 'exporters'),
    },
    areas: areas('Catalog design for stone yards, processors and handicraft makers in every part of Kishangarh.'),
    get: {
      sub: 'One design, delivered as a print file and a light PDF.',
      items: [
        g('Printer', 'Print-ready catalog PDF', 'CMYK with bleed, set up for your printer.'),
        g('DeviceMobile', 'WhatsApp PDF', 'A light copy that opens quickly on a builder’s phone.'),
        g('Table', 'Stone detail tables', 'Name, finish, size, thickness and uses in one format on every page.'),
        g('Image', 'Slab and close-up photos', 'Your slab photos cleaned up and colour-matched as closely as screens allow.'),
        g('Link', 'Clickable contact links', 'Call, WhatsApp, map and website links inside the PDF.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for new stones and new lots.'),
      ],
    },
    inputs: [
      'Your stone list with names, finishes, sizes and thickness',
      'Slab photos and close-ups of each stone',
      'Prices, if they go in the catalog or a separate list',
      'Your logo, yard address and any old catalog',
    ],
    costLead: 'Catalog design is priced per page. The total depends on the number of stones, how much photo editing your slab photos need and whether you also want a separate lot PDF or price list.',
    costIncludes: 'the print file, the WhatsApp PDF, the cover and back cover, stone detail tables, basic photo cleanup and the editable source files',
    package: CATALOG_PACKAGE,
    factors: [
      f('FileText', 'Number of pages'),
      f('Diamond', 'Stones and finishes'),
      f('Image', 'Slab photos to edit'),
      f('Receipt', 'Separate price list'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Why Buyers Forget', 'Your Stone After the Visit', ''], 'A buyer who tours the Kishangarh market sees dozens of yards in one trip.', [
      'Back home, they compare the photos on their phone, and many of those are blurry slab shots with no name, size or finish written anywhere.',
      'If your stones are hard to tell apart in those photos, the buyer calls the yard whose details they can find, which may not be yours.',
      'A catalog with a clear slab photo, close-up, name, finish and size for every stone keeps your range in front of them, and a short lot PDF on WhatsApp brings them back to order.',
    ], [r('Diamond', 'Every stone named'), r('Ruler', 'Sizes and finishes listed'), r('Image', 'Slab and close-up photos'), r('WhatsappLogo', 'PDF buyers can forward')]),
    own: {
      steps: {
        sub: 'How your stone range becomes a catalog buyers can compare and order from.',
        items: [
          s('Share the stone list', 'Send your stone names, finishes, sizes and thickness on WhatsApp, with slab photos and your old catalog.'),
          s('Fix the stone page', 'We design one page layout for a stone and try it on a busy, heavily veined slab and a plain one before laying out the rest.'),
          s('Lay out the catalog', 'Stones are grouped by type or colour family, with an index, a finishes page and your yard details at the back.'),
          s('Check and deliver', 'Your team checks every name and size. You get the print file, the WhatsApp PDF and the source files.'),
        ],
      },
      pricePages: 16,
    },
    faq: [
      q('How much does marble catalog design cost in Kishangarh?', 'The total depends on the number of stones, slab photo editing and whether you need a separate lot PDF or price list. Send your stone list on WhatsApp and you get a fixed quote before work starts.'),
      q('What is your contact number for catalog design in Kishangarh?', `Call or WhatsApp Coding Media on ${PHONE}, ${SITE.hours}. Send your stone list or old catalog in the same chat and the quote comes back on WhatsApp.`),
      officeQ,
      q('How do I choose the best catalog design company in Kishangarh?', 'Ask to see real catalogs the company has designed, check that each stone gets a slab photo, close-up, name, finish and size in one format, and get a fixed per-page price in writing. Also check that you receive a print file, a WhatsApp PDF and the editable source files.'),
      q('Marble changes from lot to lot. How do you show that in a catalog?', 'The main catalog shows each stone as a type, with a note that colour and veining vary in natural stone. For the slabs in your yard right now, we design a short lot PDF in the same style that your team can update and send on WhatsApp.'),
      q('Do you photograph the slabs?', 'No. We work with the photos you send and clean them up for the catalog. Before you shoot, we share simple tips for slab photos: even daylight, the whole slab in frame and one close-up of the veining.'),
      q('Can prices go in a separate list?', 'Yes. Most stone traders keep prices out of the catalog because rates change. We design a separate price list or rate card in the same style, so the catalog stays valid for longer.'),
      q('How do you show marble colour accurately in a catalog?', 'We ask for slab photos taken in daylight or under the same light, then colour-match them so one stone does not look warmer than the next. We add a close-up of the veining, because buyers judge marble by pattern as much as by colour.'),
    ],
    related: ['catalog-design', 'handicraft-export-catalog-design', 'kishangarh-brochure-design', 'kishangarh-website-development', 'kishangarh-packaging-design', 'kishangarh-digital-marketing'],
    portfolioSub: 'Real catalogs we designed for clients outside Kishangarh. Adarsh Udyog, a building material maker, is the closest to a stone catalog.',
    portfolio: [
      mock(M.adarshUdyog, 'Adarsh Udyog', 'Facade panel catalog, 36 patterns in six styles'),
      mock(M.agLight, 'AG Light', 'LED lighting catalog with codes and sizes'),
      mock(M.tri6, 'Tri6', 'Export catalog with sizes, colours and codes'),
    ],
  }),

  // 2. Website development company in Kishangarh
  kgh('web', {
    id: 'kishangarh-website-development',
    parent: 'website-development',
    path: '/website-development-company-kishangarh/',
    name: 'Website Development Company in Kishangarh',
    lower: 'website development in Kishangarh',
    faqName: 'website development in Kishangarh',
    crumb: 'Websites in Kishangarh',
    footerLabel: 'Website development in Kishangarh',
    icon: 'Code',
    short: 'Websites for Kishangarh marble and granite businesses, with stone galleries, slab enquiries and WhatsApp.',
    waTopic: 'a website for my Kishangarh business',
    ctaLabel: 'Website enquiry',
    pricing: {
      ...WEB,
      title: 'Website Development Company in Kishangarh | Coding Media',
      desc: `Looking for the best website company in Kishangarh for your marble business? Stone galleries, slab enquiries, yard location and WhatsApp. From ${inr(WEB.from)}.`,
    },
    portfolioT: ['Website', 'Portfolio', ''],
    h1: ['', 'Website Development Company', 'in Kishangarh'],
    intro: 'We build websites for Kishangarh marble and granite businesses: a stone gallery buyers can sort by colour and finish, slab enquiries on WhatsApp and a map to your yard.',
    points: ['Stone gallery with colour and finish filters', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Diamond', label: 'Stone gallery' },
      { icon: 'MapPin', label: 'Yard location' },
      { icon: 'WhatsappLogo', label: 'WhatsApp enquiries' },
    ],
    ogImage: '/brand/og/website-development.jpg',
    ogAlt: 'Business website on a laptop and phone, by Coding Media',
    about: {
      t: ['What the Best', 'Marble Business Websites in Kishangarh', 'Get Right'],
      sub: 'Who visits a stone trader’s website, and what they look for.',
      paras: [
        'A marble website in Kishangarh is visited by builders and architects in other states planning a trip to the market, homeowners comparing stones before they visit, and importers looking for a supplier. They want to see your stones by type and colour, check finishes and sizes, find your yard on a map and send an enquiry without a long form.',
        'We build the site around your stones. Each one gets a page with slab photos, a close-up, finishes, sizes and uses, and visitors can filter by colour, type and finish. The enquiry button opens WhatsApp with the stone name already in the message, so your team knows what the buyer is asking about.',
        'We have built websites for manufacturers such as AS Technology and Aditya Enterprises, both live today. We have not yet built a website for a Kishangarh stone business. The work runs online from our Jaipur office.',
      ],
    },
    glanceWhat: 'Website design and development for Kishangarh marble, granite and stone handicraft businesses',
    audience: 'Marble and granite traders, processors, importers, exporters and handicraft makers in Kishangarh',
    types: {
      t: ['Websites We Build for', 'Kishangarh Stone Businesses', ''],
      sub: 'Pick the site that matches how you sell.',
      items: [
        g('Diamond', 'Marble trader website', 'Stone pages with slab photos, finishes, sizes and a WhatsApp enquiry button.'),
        g('Airplane', 'Stone export website', 'English site for importers with stone range, packing and an enquiry form.'),
        g('Image', 'Slab and stock gallery', 'Current slabs and lots your team can upload from a phone.'),
        g('Gift', 'Handicraft and temple website', 'Mandirs, idols and gifts with sizes, photos and order enquiries.'),
        g('Storefront', 'Showroom website', 'Your range, showroom address, map, timings and a visit booking form.'),
        g('ArrowsClockwise', 'Website redesign', 'An old site rebuilt for phones, with your current stones.'),
      ],
    },
    industriesSub: 'Kishangarh businesses we build websites for.',
    industries: {
      t: ['Websites for', 'Kishangarh Stone Businesses', ''],
      items: IND('indian', 'imported', 'granite', 'handicraft', 'cnc', 'exporters'),
    },
    areas: areas('Websites for stone yards, processors and showrooms anywhere in Kishangarh.'),
    get: {
      sub: 'What a buyer needs before they plan a visit or call your team.',
      items: [
        g('Diamond', 'Stone pages', 'Slab photo, close-up, finishes, sizes and uses for each stone.'),
        g('MagnifyingGlass', 'Colour and finish filters', 'Buyers narrow your range down in a few taps.'),
        g('Image', 'Stock upload from a phone', 'Your team adds new slabs and lots without calling a developer.'),
        g('WhatsappLogo', 'WhatsApp and enquiry forms', 'Enquiries arrive with the stone name filled in.'),
        g('MapPin', 'Yard map and directions', 'Google Maps location, timings and a call button.'),
        g('Target', 'Basic SEO setup', 'Titles, descriptions and a sitemap for every stone page.'),
      ],
    },
    inputs: [
      'Your stone list with names, finishes and sizes',
      'Slab photos, close-ups and yard photos or videos',
      'Your catalog PDF, if you have one',
      'Yard address, timings, logo and contact numbers',
    ],
    costLead: 'The price depends on the number of stones and pages, whether visitors can filter the range, whether your team uploads stock photos and how many enquiry forms you need.',
    costIncludes: 'design, development, stone pages, filters, WhatsApp and enquiry forms, map and contact details, basic SEO setup and launch support',
    factors: [
      f('Layout', 'Number of pages'),
      f('Diamond', 'Stones in the range'),
      f('MagnifyingGlass', 'Filters and search'),
      f('Image', 'Stock upload'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Do Buyers Find', 'Your Yard Before They Visit', '?'], 'Builders and architects plan their Kishangarh trip online. A missing or old website costs you the visit.', [
      'Many stone businesses in Kishangarh have no website, or one with a few old photos and a phone number.',
      'A buyer planning a trip shortlists the yards they can see online first. If they cannot see your stones, finishes or location, your yard is not on the list.',
      'A website with every stone, current slab photos, a map and WhatsApp on every page puts your yard on that shortlist.',
    ], [r('Diamond', 'Your range online'), r('Image', 'Current slab photos'), r('MapPin', 'Easy to find the yard'), r('WhatsappLogo', 'Enquiries on WhatsApp')]),
    own: {
      steps: {
        sub: 'How your stone range becomes a website buyers enquire from.',
        items: [
          s('Map the range', 'We list your stones, finishes, sizes and yard details, and agree the pages and filters with you on a call.'),
          s('Design the stone page', 'You approve the home page and one stone page design before development starts.'),
          s('Build and load the stones', 'We build the site, add every stone, connect WhatsApp, the map and forms, and test it on phones.'),
          s('Launch and train', 'The site goes live, and your team is shown how to add new stones and slab photos.'),
        ],
      },
    },
    faq: [
      q('How much does a website for a Kishangarh marble business cost?', 'The total depends on the number of stones and pages, the filters and whether your team uploads stock photos. You get a fixed quote on WhatsApp before work starts.'),
      q('Can my team upload new slabs and lots?', 'Yes. You are shown how to add a stone, slab photos and a lot from a phone. For bigger changes, send a message and you get a quote first.'),
      officeQ,
      q('How do I choose the best website development company in Kishangarh?', 'Open live websites the company has built and try them on your phone. Check that it can show a large stone range with filters and photos, that the price is fixed before work starts, and that the domain and site stay in your name.'),
      q('Should we show prices on the website?', 'Most stone traders do not, because rates change with the lot. Stone pages can show the range and a button to ask for today’s rate on WhatsApp instead.'),
      q('Do you build websites for stone exporters?', 'Yes. Export sites are written in clear English, with your stone range, processing, packing and an enquiry form up front. Other languages can be added if you supply the text.'),
      q('What is your contact number for website development in Kishangarh?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Share your current website or catalog and a quote follows on WhatsApp.`),
    ],
    related: ['website-development', 'catalog-website', 'kishangarh-digital-marketing', 'kishangarh-catalog-design', 'kishangarh-brochure-design', 'kishangarh-packaging-design'],
    portfolioSub: 'Live websites we built for manufacturers and other clients outside Kishangarh. Open any site to see how it works on a phone.',
    portfolio: liveSites('astechnology', 'adityaaem', 'softcomfort'),
  }),

  // 3. Brochure design services in Kishangarh
  kgh('design', {
    id: 'kishangarh-brochure-design',
    parent: 'brochure-design',
    path: '/brochure-design-services-kishangarh/',
    name: 'Brochure Design Services in Kishangarh',
    lower: 'brochure design in Kishangarh',
    faqName: 'brochure design in Kishangarh',
    crumb: 'Brochure design in Kishangarh',
    footerLabel: 'Brochure design in Kishangarh',
    icon: 'FileText',
    short: 'Company profiles, stone range brochures and trade fair leaflets for Kishangarh businesses.',
    waTopic: 'a brochure for my Kishangarh business',
    ctaLabel: 'Brochure enquiry',
    pricing: {
      ...BRO,
      title: 'Brochure Design Services in Kishangarh | Coding Media',
      desc: 'Looking for the best brochure designer in Kishangarh? Company profiles, stone range brochures and export leaflets for marble businesses, in print and PDF.',
    },
    portfolioT: ['Brochure Design', 'Portfolio', ''],
    h1: ['', 'Brochure Design Services', 'in Kishangarh'],
    intro: 'We design company profiles, stone range brochures and trade fair leaflets for Kishangarh marble and granite businesses, as a print file and a WhatsApp PDF from one design.',
    points: ['Company profiles and stone range brochures', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Buildings', label: 'Company profile' },
      { icon: 'Diamond', label: 'Stone range' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/brochure-design.jpg',
    ogAlt: 'Helium Foils product brochure designed by Coding Media: cover page between two inside pages',
    about: {
      t: ['What the Best', 'Kishangarh Company Brochures', 'Do'],
      sub: 'Where a brochure fits next to your full catalog.',
      paras: [
        'A catalog lists every stone. A brochure tells a buyer who you are and why to buy from you: your yard and processing, the stones you specialise in, the projects you have supplied and how you pack and dispatch. Kishangarh businesses hand one to visiting builders, carry it to trade fairs and send it as the first PDF to an importer.',
        'We also design short leaflets for a new stone or lot, rate cards, project reference sheets and brochures for handicraft and temple makers. Each one comes as a print file and a light PDF that opens quickly on WhatsApp.',
        'Our brochure work so far is for clients outside Kishangarh, including Helium Foils, Microtek Transformers and Seizo Technology Solutions. We plan the pages with you over WhatsApp and calls from our Jaipur office.',
      ],
    },
    glanceWhat: 'Brochure and company profile design for Kishangarh marble, granite and handicraft businesses',
    audience: 'Marble and granite traders, processors, importers, exporters and handicraft makers in Kishangarh',
    types: {
      t: ['Brochures We Design for', 'Kishangarh Businesses', ''],
      sub: 'Short documents for the moments a full catalog is too much.',
      items: [
        g('Buildings', 'Company profile', 'Yard, processing, stone range, projects supplied and dispatch, in a few pages.'),
        g('Diamond', 'Stone range brochure', 'Your main stones with photos, finishes and uses.'),
        g('Presentation', 'Trade fair leaflet', 'A short leaflet for your stall, with a QR code to the full catalog.'),
        g('Airplane', 'Export brochure', 'Clear English pages for importers, with processing and packing details.'),
        g('Receipt', 'Rate card', 'A one-page rate list in the same style, easy to update.'),
        g('Gift', 'Handicraft and temple brochure', 'Mandirs, idols and gifts with photos, sizes and codes.'),
      ],
    },
    industriesSub: 'Kishangarh businesses we design brochures for.',
    industries: {
      t: ['Brochures for', 'Kishangarh Stone Businesses', ''],
      items: IND('indian', 'imported', 'granite', 'handicraft', 'cnc', 'exporters'),
    },
    areas: areas('Brochure and company profile design for businesses across Kishangarh.'),
    get: {
      sub: 'One design, ready for print and for WhatsApp.',
      items: [
        g('ListChecks', 'Page plan', 'A page-by-page outline agreed with you before design starts.'),
        g('PencilSimple', 'Help with the text', 'Your notes shaped into short, clear English.'),
        g('Printer', 'Print-ready brochure PDF', 'CMYK with bleed, set up for your printer.'),
        g('DeviceMobile', 'WhatsApp PDF', 'A light copy with clickable phone, map and email links.'),
        g('QrCode', 'QR code to your catalog', 'Takes a buyer from the brochure to the full catalog or website.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for updates.'),
      ],
    },
    inputs: [
      'Company details: yard, processing, stone range and markets',
      'Projects you have supplied and can name',
      'Yard, slab and project photos',
      'Your logo and any old brochure',
    ],
    costLead: 'The price depends on the number of pages, how much help you need with the text and how many photos need editing.',
    costIncludes: 'the page plan, help with the text, the print file, the WhatsApp PDF and the editable source files',
    factors: [
      f('FileText', 'Number of pages'),
      f('PencilSimple', 'Writing help needed'),
      f('Image', 'Photo editing needed'),
      f('Printer', 'Print, digital or both'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Does Your Brochure', 'Say What Makes Your Yard Different', '?'], 'Many Kishangarh yards sell the same stones. Buyers need a reason to pick yours.', [
      'Many stone brochures list the same stone names as every other yard, with stock photos and little about the business.',
      'A builder comparing suppliers wants to know your speciality, your processing, projects you have supplied and how you dispatch. If the brochure does not say, the choice comes down to price alone.',
      'A planned brochure puts those facts first and keeps every page short, so it works in a meeting, at a stall and as a WhatsApp PDF.',
    ], [r('SealCheck', 'Your speciality up front'), r('FileText', 'Short, clear pages'), r('QrCode', 'Link to the full catalog'), r('WhatsappLogo', 'PDF that opens fast')]),
    own: {
      steps: {
        sub: 'How your company story becomes a brochure buyers keep.',
        items: [
          s('Agree the page plan', 'On a call or chat we list what each page covers: company, yard, stones, projects and contact.'),
          s('Shape the text', 'Your notes become short English text, and you approve it before design.'),
          s('Design and revise', 'You see the full brochure and send changes on WhatsApp until it is right.'),
          s('Deliver both files', 'You get the print file, the WhatsApp PDF and the source files.'),
        ],
      },
    },
    faq: [
      q('How much does brochure design cost in Kishangarh?', 'The total depends on the number of pages, the writing help you need and photo editing. You get a fixed quote on WhatsApp before work starts.'),
      q('What is the difference between a brochure and a catalog?', 'A catalog lists every stone with finishes and sizes. A brochure is a few pages about your business and speciality, used to win the first meeting. Many stone businesses order both in the same style.'),
      officeQ,
      q('How do I choose the best brochure designer in Kishangarh?', 'Look at real brochures and company profiles the designer has made, ask whether they help with the text, and check that you get both a print file and a WhatsApp PDF. A fixed quote and editable source files are worth asking for too.'),
      q('Can you write the text for our company profile?', 'Yes. Send notes, a voice message in Hindi or English, or your old profile, and the text is written in clear, short English for you to check before design starts.'),
      q('Can we list projects we have supplied stone to?', 'Yes, if you have the right to name them. A project page with a photo, the stone used and the city works well. Leave out any project you cannot name publicly.'),
      q('What is your contact number for brochure design in Kishangarh?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Send your old brochure or notes in the chat for a quote.`),
    ],
    related: ['brochure-design', 'company-profile-design', 'kishangarh-catalog-design', 'kishangarh-packaging-design', 'kishangarh-website-development', 'kishangarh-digital-marketing'],
    portfolioSub: 'Brochures and company profiles we designed for clients outside Kishangarh.',
    portfolio: [
      mock(M.heliumFoils, 'Helium Foils', 'Product brochure with a company profile section'),
      mock(M.seizo, 'Seizo Technology Solutions', 'Company profile for a sheet metal maker'),
      mock(M.microtek, 'Microtek Transformers', 'Company and product brochure'),
    ],
  }),

  // 4. Digital marketing agency in Kishangarh
  kgh('marketing', {
    id: 'kishangarh-digital-marketing',
    parent: 'seo',
    path: '/digital-marketing-agency-kishangarh/',
    name: 'Digital Marketing Agency in Kishangarh',
    lower: 'digital marketing in Kishangarh',
    faqName: 'digital marketing in Kishangarh',
    crumb: 'Digital marketing in Kishangarh',
    footerLabel: 'Digital marketing in Kishangarh',
    icon: 'Megaphone',
    short: 'SEO, Google Business Profile, slab videos and Google Ads for Kishangarh marble businesses.',
    waTopic: 'digital marketing for my Kishangarh business',
    ctaLabel: 'Marketing enquiry',
    pricing: {
      ...SEO,
      costLine: `SEO and GEO plans for Kishangarh businesses start from ${inr(SEO.from)} a month.`,
      title: 'Digital Marketing Agency in Kishangarh for Marble Traders',
      desc: `Looking for the best digital marketing agency in Kishangarh? SEO, Google Business Profile, slab reels and Google Ads for marble yards. From ${inr(SEO.from)}/month.`,
    },
    h1: ['', 'Digital Marketing Agency', 'in Kishangarh'],
    intro: 'We run SEO, Google Business Profile, social media and Google Ads for Kishangarh marble and granite businesses, so builders, architects and homeowners find your yard when they search.',
    points: ['SEO for stone name and marble searches', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'MagnifyingGlass', label: 'SEO' },
      { icon: 'MapPin', label: 'Google Business Profile' },
      { icon: 'InstagramLogo', label: 'Slab reels' },
    ],
    ogImage: '/brand/og/seo.jpg',
    ogAlt: 'SEO and digital marketing service by Coding Media',
    about: {
      t: ['How the Best', 'Kishangarh Marble Yards', 'Get Found Online'],
      sub: 'Who searches for Kishangarh marble online, and how we help them find you.',
      paras: [
        'Buyers search before they travel. A builder in Gujarat looks up a stone name and its rate, an architect searches for a marble supplier in Kishangarh, and a family planning a new house watches slab videos on Instagram and YouTube before choosing a yard. Digital marketing puts your business in front of them and turns the search into a call or a visit.',
        'For Kishangarh businesses we start with your Google Business Profile, because visitors in the market search for yards near them, and with SEO pages for the stones you sell. Short slab and yard videos show your stock to buyers who cannot visit yet, and Google Ads can bring enquiries from chosen states or cities.',
        'Every plan comes with a monthly report on what was done and what changed. Nobody can honestly promise a top ranking, and we do not. We work with you online from our Jaipur office.',
      ],
    },
    glanceWhat: 'SEO, Google Business Profile, social media and Google Ads for Kishangarh businesses',
    audience: 'Marble and granite traders, processors, importers, exporters and handicraft makers in Kishangarh',
    types: {
      t: ['Digital Marketing Services for', 'Kishangarh Businesses', ''],
      sub: 'Pick the channels that match the buyers you want.',
      items: [
        g('MapPin', 'Google Business Profile', 'Yard and showroom listing with photos, stones, timings and reviews from real customers.'),
        g('MagnifyingGlass', 'SEO for stone searches', 'Pages for the stones, finishes and uses buyers search, so they find your yard.'),
        g('InstagramLogo', 'Slab and yard reels', 'Short videos of new slabs and lots for Instagram, YouTube and WhatsApp.'),
        g('Target', 'Google Ads for enquiries', 'Ads for chosen stones, states or cities, with a set monthly budget.'),
        g('Robot', 'GEO for AI search', 'Clear answers and structured data so AI tools can understand your business.'),
        g('ChartBar', 'Monthly reports', 'What was done, what changed and what comes next.'),
      ],
    },
    industriesSub: 'Kishangarh businesses we market online.',
    industries: {
      t: ['Digital Marketing for', 'Kishangarh Stone Businesses', ''],
      items: IND('indian', 'imported', 'granite', 'handicraft', 'cnc', 'exporters'),
    },
    areas: areas('Digital marketing for stone businesses in every part of Kishangarh.'),
    get: {
      sub: 'What a monthly plan covers, agreed before work starts.',
      items: [
        g('MagnifyingGlass', 'Keyword and competitor review', 'The searches your buyers use, and the Kishangarh yards that show up for them.'),
        g('Article', 'Stone pages', 'Pages written for the stone names, finishes and uses buyers search.'),
        g('MapPin', 'Google Business Profile upkeep', 'Photos, stones and posts kept current.'),
        g('InstagramLogo', 'Reels and posts', 'Slab and yard videos edited for each platform.'),
        g('Target', 'Ad campaigns', 'Set up and tuned if Google Ads are part of the plan.'),
        g('ChartBar', 'Monthly report', 'Plain numbers on visits, calls and enquiries.'),
      ],
    },
    inputs: [
      'Your website and Google Business Profile access',
      'The stones and states you want to sell more in',
      'Kishangarh competitors you watch',
      'Slab, yard and project photos and videos',
    ],
    costLead: 'The price depends on the channels in your plan, the number of stones and markets you target and how much content is needed each month. Ad spend is paid by you to Google or Meta and is separate from our fee.',
    costIncludes: 'planning, the agreed monthly work, content for the chosen channels and a monthly report',
    factors: [
      f('Megaphone', 'Channels in the plan'),
      f('Diamond', 'Stones targeted'),
      f('Globe', 'States or countries targeted'),
      f('FilmSlate', 'Videos each month'),
      f('Target', 'Ad budget'),
    ],
    problem: P(['Do Buyers Find', 'Another Kishangarh Yard', 'First?'], 'Many yards in Kishangarh sell the same stones. Buyers call the ones they find first.', [
      'Many stone businesses have an incomplete Google listing, no website pages for their stones and social accounts that post now and then.',
      'When a builder searches for a stone name or a marble supplier in Kishangarh, those businesses do not show up, so the call goes to a yard that does.',
      'A complete Google Business Profile, pages for your main stones and regular slab videos give buyers more ways to find you and a reason to visit.',
    ], [r('MapPin', 'Found on Google Maps'), r('MagnifyingGlass', 'Found for stone searches'), r('InstagramLogo', 'New slabs seen by buyers'), r('ChartBar', 'A clear monthly report')]),
    own: {
      steps: {
        sub: 'How a monthly plan starts for a Kishangarh business.',
        items: [
          s('Review your presence', 'We check your Google listing, website and social accounts, and the Kishangarh yards you compete with.'),
          s('Agree the plan', 'You approve the channels, the stones and markets to target, and the monthly work.'),
          s('Do the work', 'Pages, listing updates, videos and ads go live each month, with your approval for anything public.'),
          s('Report and adjust', 'A monthly report shows calls, enquiries and changes, and the next month’s plan follows.'),
        ],
      },
    },
    faq: [
      q('How much does digital marketing cost for a Kishangarh business?', 'The total depends on the channels, the stones and markets you target and the content needed each month. Ad spend is separate and paid to Google or Meta. You get a fixed monthly quote first.'),
      q('Can you get my yard to the top of Google in Kishangarh?', 'No one can honestly guarantee a ranking. We build pages for the searches your buyers use, keep your Google Business Profile complete and current, and report the results every month, so you can see what is working.'),
      officeQ,
      q('How do I choose the best digital marketing agency in Kishangarh?', 'Ask what work is done each month, how results are reported, and whether your accounts stay in your name. Be careful with any agency that guarantees a number one ranking, because nobody controls Google’s results.'),
      q('Where should a marble business start?', 'Most start with the Google Business Profile, because buyers in and around the market search for yards near them, and with website pages for their main stones. Slab videos help show stock to buyers who cannot visit, and Google Ads suit businesses that want enquiries from chosen states quickly.'),
      q('Do we keep our accounts if we stop?', 'Yes. Your website, Google listing and ad and social accounts stay in your name, and you keep access if the plan ends.'),
      q('What is your contact number for digital marketing in Kishangarh?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Share your website or Google listing and the markets you want, and a plan and quote follow.`),
    ],
    related: ['seo', 'social-media', 'google-ads', 'kishangarh-website-development', 'kishangarh-catalog-design', 'kishangarh-brochure-design'],
  }),

  // 5. Packaging design services in Kishangarh
  kgh('design', {
    id: 'kishangarh-packaging-design',
    parent: 'packaging-design',
    path: '/packaging-design-services-kishangarh/',
    name: 'Packaging Design Services in Kishangarh',
    lower: 'packaging design in Kishangarh',
    faqName: 'packaging design in Kishangarh',
    crumb: 'Packaging design in Kishangarh',
    footerLabel: 'Packaging design in Kishangarh',
    icon: 'Package',
    short: 'Handicraft gift boxes, export crate labels, slab stickers and powder bags for Kishangarh businesses.',
    waTopic: 'packaging design for my Kishangarh business',
    ctaLabel: 'Packaging enquiry',
    pricing: {
      ...PACK,
      title: 'Packaging & Label Design in Kishangarh | Coding Media',
      desc: 'Looking for the best packaging designer in Kishangarh? Marble handicraft gift boxes, export crate labels, slab stickers and powder bags, ready for print.',
    },
    portfolioT: ['Packaging Design', 'Portfolio', ''],
    h1: ['', 'Packaging and Label Design', 'in Kishangarh'],
    intro: 'We design gift boxes for marble handicrafts, labels for export crates, slab and lot stickers and printed bags for mineral powder makers in Kishangarh, set on your printer’s dieline.',
    points: ['Boxes, crate labels and slab stickers', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Gift', label: 'Gift boxes' },
      { icon: 'Tag', label: 'Labels and stickers' },
      { icon: 'Printer', label: 'Print-ready files' },
    ],
    ogImage: '/brand/og/packaging-design.jpg',
    ogAlt: 'Cleome skincare gift box and product packaging designed by Coding Media',
    about: {
      t: ['What the Best', 'Packaging from Kishangarh', 'Shows'],
      sub: 'Where design matters in a stone business’s packing.',
      paras: [
        'Most slabs leave Kishangarh on a truck or in a wooden crate, and that packing is built by your packers. What we design is the printed part around it: gift boxes for marble idols, coasters and decor, labels for export crates with the item, size, weight and handling marks, and stickers for slabs and lots with the stone name, size and your contact.',
        'Handicraft and temple makers selling online or to gift shops need a box that protects the piece and looks good when it is opened. Mineral and marble powder units need printed bags with grade, weight and batch details. We design these as a set, so one layout covers every size and grade.',
        'Our published packaging work is for skincare, haircare and food brands such as Cleome, Earth Shine and One Mint. We have not yet published packaging for a Kishangarh business. Files are shared over WhatsApp from our Jaipur office.',
      ],
    },
    glanceWhat: 'Gift box, crate label, slab sticker and bag design for Kishangarh stone and handicraft businesses',
    audience: 'Marble handicraft makers, stone exporters, traders and mineral powder units in Kishangarh',
    types: {
      t: ['Packaging We Design for', 'Kishangarh Businesses', ''],
      sub: 'Boxes, labels and bags for what Kishangarh ships.',
      items: [
        g('Gift', 'Handicraft gift boxes', 'Printed boxes for idols, coasters, decor and small marble gifts.'),
        g('Airplane', 'Export crate labels', 'Item, size, weight, country of origin and handling marks for each crate.'),
        g('Tag', 'Slab and lot stickers', 'Stone name, size, lot number and your contact on every slab.'),
        g('Package', 'Mineral powder bags', 'Printed bags with grade, weight and batch details.'),
        g('Drop', 'Stone care product labels', 'Labels for polish, cleaners and sealers sold to customers.'),
        g('ArrowsClockwise', 'Box and label redesign', 'Old packaging redrawn when the original files are lost.'),
      ],
    },
    industriesSub: 'Kishangarh businesses we design packaging for.',
    industries: {
      t: ['Packaging for', 'Kishangarh Businesses', ''],
      items: IND('handicraft', 'exporters', 'indian', 'imported', 'granite', 'minerals'),
    },
    areas: areas('Box, label and bag design for businesses across Kishangarh.'),
    get: {
      sub: 'Files your printer can work from without questions.',
      items: [
        g('PencilRuler', 'Artwork on your dieline', 'Set on the dieline or bag size your printer sends.'),
        g('Stack', 'Set by size and grade', 'One layout with the variants your range needs.'),
        g('Table', 'Details panel', 'Item, size, weight and batch details from your figures.'),
        g('Printer', 'Print-ready files', 'Set up for the print method and colours your printer uses.'),
        g('Tag', 'Matching labels', 'Crate labels and slab stickers in the same style.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for new items.'),
      ],
    },
    inputs: [
      'Box or bag sizes and the dieline from your printer',
      'Items, sizes, grades and weights you ship',
      'Any marks your buyer or importer asks for',
      'Your logo and photos of your current packaging',
    ],
    costLead: 'The price depends on the number of boxes, bags or labels, the sizes and variants in the set, and the marks each one needs.',
    costIncludes: 'artwork on your dieline, the variants for each size and grade, print-ready files and editable source files',
    factors: [
      f('Package', 'Boxes, bags or labels'),
      f('Stack', 'Sizes and variants'),
      f('Airplane', 'Export marks'),
      f('Tag', 'Stickers needed'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Does Your Packing', 'Carry Your Name', '?'], 'A marble piece can travel far from Kishangarh without your name on it.', [
      'Many handicraft pieces ship in plain boxes, and many slabs and crates carry only a hand-written code.',
      'The buyer who receives them cannot tell where to reorder, and a wrong size or lot is harder to spot at loading.',
      'A printed box, a clear crate label and a slab sticker with the stone, size, lot and your contact make dispatch easier to check and bring repeat orders back to you.',
    ], [r('Gift', 'Boxes that carry your brand'), r('Tag', 'Lots and sizes marked clearly'), r('Truck', 'Fewer dispatch mix-ups'), r('Phone', 'Your contact on every piece')]),
    own: {
      steps: {
        sub: 'How your packing goes from sizes and marks to print files.',
        items: [
          s('Collect sizes and marks', 'Your printer’s dielines or bag sizes, and the marks each item needs.'),
          s('Design the master', 'One design for the main box, label or bag, approved by you on WhatsApp.'),
          s('Make the variants', 'Every size, grade and export version built from the master.'),
          s('Check and hand over', 'Your team checks text and marks, then your printer gets print-ready files.'),
        ],
      },
    },
    faq: [
      q('How much does packaging design cost in Kishangarh?', 'The total depends on the number of boxes, bags or labels and the sizes and variants in the set. You get a fixed quote on WhatsApp before work starts.'),
      q('Can you work with my printer’s dieline?', 'Yes. Send the dieline or bag size your printer uses, and the artwork is set on it for their print method. If you do not have one, ask them for it first.'),
      officeQ,
      q('How do I choose the best packaging designer in Kishangarh?', 'Check real packaging the designer has made, confirm they can work on your printer’s dieline, and ask how they handle sizes, grades and export marks across a range. Get a fixed quote and the editable source files.'),
      q('Do you make the boxes or wooden crates?', 'No. We design the printed artwork and send print-ready files to you or your printer. Wooden crates are built by your packers; we design the labels that go on them.'),
      q('Can you design labels for export crates?', 'Yes. Crate labels carry the item, size, weight, country of origin and the handling marks your importer asks for. Send the importer’s requirements with the order.'),
      q('What is your contact number for packaging design in Kishangarh?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Send a photo of your current box or label and the sizes you ship for a quote.`),
    ],
    related: ['packaging-design', 'label-design', 'kishangarh-catalog-design', 'kishangarh-brochure-design', 'kishangarh-website-development', 'kishangarh-digital-marketing'],
    portfolioSub: 'Packaging we designed for skincare, haircare and food brands outside Kishangarh.',
    portfolio: [
      pack('cleome-skincare-gift-box-packaging', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', 'Cleome', 'Skincare gift box, bottle, tube and jar'),
      pack('earth-shine-nano-plastia-bottles-on-podium', 'Earth Shine Nano Plastia hair treatment bottles designed by Coding Media', 'Earth Shine', 'Hair treatment bottle range'),
      pack('one-mint-mouth-freshener-sachets', 'One Mint mouth freshener sachets designed by Coding Media', 'One Mint', 'Mouth freshener sachets'),
    ],
  }),
]
