// Morbi local landing pages (owner, 10 Dec 2026): catalog, website,
// brochure, digital marketing and packaging design for Morbi's ceramic
// cluster. Coding Media has no office in Morbi (the only office is in
// Sanganer, Jaipur), so every page says it serves Morbi online. No Morbi
// client is named, because none is on the site yet; the portfolio shows real
// work for other clients with honest captions.
//
// Morbi facts come from published sources (docs/MORBI_SEO.md): about 1,200
// ceramic units and 150 to 200 wall clock units (DeshGujarat, Jan 2026), and
// the ceramic areas named in the BEE situation analysis of the Morbi cluster
// (8-A National Highway, Lalpar, Old Ghuntu Road, Lakhdhirpur Road, Dhuva
// Road, Jambudiya). Rafaleshwar comes from the owner's keyword list.
//
// Prices come from the parent page's entry in pricing.js, so a Morbi page
// always shows the same price as the main service page.
import { industryPage, g, i, f, q, r, P, work, liveSites } from './industries-shared'
import { SERVICE_PRICING, inr } from './pricing'
import { MOCKUPS as M } from '../mockups'
import { CATALOG_PACKAGE } from '../catalogDesign'
import { SITE } from '../site'

const s = (title, text) => ({ title, text })
const mock = (m, title, text) => ({ ...m, title, text })
const pack = (file, alt, title, text) => work(`/portfolio/packaging/${file}.webp`, alt, title, text, 1200, 800)

const PHONE = SITE.phone

// Schema areaServed for every Morbi page (schema.js reads s.areaServed).
const MORBI_AREA = [
  { '@type': 'City', name: 'Morbi', containedInPlace: { '@type': 'State', name: 'Gujarat' } },
  { '@type': 'AdministrativeArea', name: 'Morbi district' },
  { '@type': 'State', name: 'Gujarat' },
  { '@type': 'Country', name: 'India' },
]

// Local areas section. Same places on each page, with a line about the
// service on that page.
const AREA_ITEMS = [
  i('MapPin', '8-A National Highway', 'Tile and vitrified units along the highway out of Morbi.'),
  i('MapPin', 'Lalpar', 'Ceramic factories and showrooms on the Lalpar side of the city.'),
  i('MapPin', 'Ghuntu and Old Ghuntu Road', 'Tile makers and suppliers around Ghuntu.'),
  i('MapPin', 'Rafaleshwar', 'Ceramic and allied units around Rafaleshwar.'),
  i('MapPin', 'Lakhdhirpur Road', 'Wall, floor and vitrified tile plants on Lakhdhirpur Road.'),
  i('MapPin', 'Dhuva Road', 'Factories on the Morbi to Dhuva stretch towards Wankaner.'),
  i('MapPin', 'Jambudiya', 'Ceramic units in and around Jambudiya.'),
  i('MapPin', 'Morbi city and district', 'Traders, exporters and makers across Morbi, Wankaner, Halvad and Tankara.'),
]

const areas = (sub) => ({
  t: ['Serving Factories Across', 'Morbi', ''],
  sub,
  items: AREA_ITEMS,
  note: 'Our office is in Jaipur. Morbi clients work with us on WhatsApp, phone, video calls and email, and files are shared the same way.',
})

const MORBI_INDUSTRIES = {
  vitrified: i('SquaresFour', 'Vitrified and GVT tiles', 'Large format, glazed vitrified and slab ranges.'),
  wall: i('Wall', 'Wall tiles', 'Kitchen, bathroom and elevation tile series.'),
  floor: i('SquaresFour', 'Ceramic floor and parking tiles', 'Floor, parking and outdoor tile ranges.'),
  sanitary: i('Bathtub', 'Sanitaryware', 'Closets, basins and bathroom sets.'),
  clocks: i('Clock', 'Wall clocks', 'Clock makers and brands, from home to gift ranges.'),
  bags: i('Package', 'PP woven bags', 'Polypack and PP woven fabric makers.'),
  traders: i('Truck', 'Tile traders and exporters', 'Merchant exporters and trading houses.'),
}

const IND = (...keys) => keys.map((k) => MORBI_INDUSTRIES[k])

// Same breadcrumb parent and footer group for all five pages.
// "catalog design in Morbi" -> "Catalog Design in Morbi" for sentence headings.
const titleCase = (t) => t.replace(/\b([a-z])([a-z]*)/g, (w, a, b) => (w === 'in' ? w : a.toUpperCase() + b))
const labels = (lower) => ({ labelIn: titleCase(lower), label: titleCase(lower.replace(' in Morbi', '')) })

const morbi = (cat, p) =>
  industryPage(cat, 'morbi', {
    areaServed: MORBI_AREA,
    // Breadcrumb Home > Locations > Morbi (owner, 10 Dec 2026: "make it location pages").
    location: { name: 'Morbi', path: '/locations/morbi/' },
    whereWeWork: 'Serving Morbi from our Jaipur office, fully online',
    ...labels(p.lower),
    ...p,
  })

const ownerQ = q(
  'Do you have an office in Morbi?',
  `No. Our office is in Sanganer, Jaipur. Morbi companies work with us over WhatsApp, phone, video calls and email, and the final files reach you the same way. Call or WhatsApp ${PHONE} to start.`,
)

const CAT = SERVICE_PRICING['tile-sanitaryware-catalog-design']
const WEB = SERVICE_PRICING['website-development']
const BRO = SERVICE_PRICING['brochure-design']
const SEO = SERVICE_PRICING.seo
const PACK = SERVICE_PRICING['packaging-design']

export const MORBI_SERVICES = [
  // 1. Catalog designing services in Morbi
  morbi('design', {
    id: 'morbi-catalog-design',
    parent: 'catalog-design',
    path: '/catalog-designing-services-morbi/',
    name: 'Catalog Designing Services in Morbi',
    lower: 'catalog design in Morbi',
    faqName: 'tile catalog design in Morbi',
    crumb: 'Catalog design in Morbi',
    footerLabel: 'Catalog design in Morbi',
    icon: 'BookOpen',
    short: 'Tile, sanitaryware and product catalogs for Morbi manufacturers and exporters.',
    waTopic: 'a catalog for my Morbi company',
    ctaLabel: 'Catalog enquiry',
    pricing: {
      ...CAT,
      title: `Catalog Designing Services in Morbi | ${inr(CAT.from)}/Page`,
      desc: `Looking for the best catalog design company in Morbi? Tile and sanitaryware catalogs with series, sizes and box details, in print and PDF. ${inr(CAT.from)} per page.`,
    },
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    h1: ['', 'Catalog Designing Services', 'in Morbi'],
    intro: 'We design tile, sanitaryware and product catalogs for Morbi factories: every series with sizes, finishes and box details, as a print file and a WhatsApp PDF.',
    points: ['Series, size and packing tables', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'SquaresFour', label: 'Tile series' },
      { icon: 'Package', label: 'Packing details' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/tile-sanitaryware-catalog-design.jpg',
    ogAlt: 'Adarsh Udyog facade panel catalog designed by Coding Media: printed covers',
    about: {
      t: ['What the Best', 'Tile Catalogs in Morbi', 'Get Right'],
      sub: 'What a Morbi tile catalog has to do, and how we design one.',
      paras: [
        'A Morbi tile catalog has one job: help a dealer, architect or overseas buyer pick a series and order the right size, finish and quantity. Each series needs a room photo, the designs and their codes, sizes and thickness, the surface finish, and the packing details buyers plan with, such as pieces and square metres per box and box weight.',
        'Morbi has about 1,200 ceramic units, and many launch new designs every season, so buyers usually have several catalogs open before they call. If every series sits in the same layout, with codes large enough to quote on WhatsApp, dealers can order from it and your team can update it next season without starting over.',
        'Coding Media designs catalogs from Jaipur for clients across India, Morbi included. We have not yet published a catalog for a Morbi tile company. The closest work on our site is a building material catalog for Adarsh Udyog, built around design styles and a specification page.',
      ],
    },
    glanceWhat: 'Catalog design for tile, sanitaryware, wall clock and other Morbi manufacturers',
    audience: 'Tile and sanitaryware makers, exporters, traders and clock brands in Morbi',
    types: {
      t: ['Catalogs We Design for', 'Morbi Companies', ''],
      sub: 'Pick the format your dealers and buyers use. Many factories order two or three together.',
      items: [
        g('SquaresFour', 'Full tile catalog', 'Every series with room photos, design codes, sizes, finishes and thickness.'),
        g('Airplane', 'Export catalog', 'English catalog with packing, pallet and container loading details for importers.'),
        g('FilePdf', 'Digital catalog for WhatsApp', 'A light PDF per series or size that dealers can forward in one tap.'),
        g('Sparkle', 'New launch catalog', 'A short catalog for a new size, finish or season of designs.'),
        g('Bathtub', 'Sanitaryware catalog', 'Product photos, codes, dimensions and fitting details for each model.'),
        g('Clock', 'Wall clock catalog', 'Models with sizes, colours and box quantities for distributors.'),
      ],
    },
    industriesSub: 'Morbi businesses we design catalogs for.',
    industries: {
      t: ['Catalogs for', 'Morbi Industries', ''],
      items: IND('vitrified', 'wall', 'floor', 'sanitary', 'clocks', 'traders'),
    },
    areas: areas('Catalog design for ceramic, sanitaryware and clock companies in every part of Morbi.'),
    get: {
      sub: 'One design, delivered as a print file and a light PDF.',
      items: [
        g('Printer', 'Print-ready catalog PDF', 'CMYK with bleed, set up for your printer in Morbi or Rajkot.'),
        g('DeviceMobile', 'WhatsApp PDF', 'A light copy that opens quickly on a dealer’s phone.'),
        g('Table', 'Series and packing tables', 'Sizes, finish, thickness and box details in one format on every page.'),
        g('House', 'Room photo pages', 'Your room renders or photos placed beside each series.'),
        g('Link', 'Clickable contact links', 'Call, WhatsApp, email and website links inside the PDF.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for new designs next season.'),
      ],
    },
    inputs: [
      'Series list with design names, codes, sizes and finishes',
      'Room renders or photos for each series',
      'Packing details: pieces, square metres and weight per box',
      'Your logo, certifications and any old catalog',
    ],
    costLead: 'Catalog design is priced per page. The total depends on the number of series and sizes, how many room photos need editing and whether you need separate print and export versions.',
    costIncludes: 'the print file, the WhatsApp PDF, the cover and back cover, series and packing tables, basic photo cleanup and the editable source files',
    package: CATALOG_PACKAGE,
    factors: [
      f('FileText', 'Number of pages'),
      f('SquaresFour', 'Series and sizes'),
      f('House', 'Room photos to edit'),
      f('Airplane', 'Export version'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Why Morbi Buyers', 'Skip Some Catalogs', ''], 'Dealers compare many Morbi catalogs and put aside the ones that are hard to read.', [
      'Many tile catalogs show designs with tiny codes, and leave sizes and box details out or move them around from page to page.',
      'A dealer building a quote then has to message your team for each detail, and an export buyer comparing three suppliers may pick the one whose catalog answers first.',
      'When every series follows one layout, with room photo, codes, sizes and packing details in the same place, buyers can order from the PDF and your sales team answers fewer questions.',
    ], [r('SquaresFour', 'Series in one layout'), r('Tag', 'Codes easy to quote'), r('Package', 'Box details on the page'), r('WhatsappLogo', 'PDF dealers can forward')]),
    own: {
      steps: {
        sub: 'How a season of tile designs becomes a catalog dealers order from.',
        items: [
          s('Share the series list', 'Send your design names, codes, sizes, finishes and packing details on WhatsApp, with room renders and your old catalog.'),
          s('Fix the series layout', 'We design one spread for a series and test it on your largest and smallest range before laying out the rest.'),
          s('Lay out the catalog', 'Series are grouped by size or application, with an index and a technical and packing page at the back.'),
          s('Check codes and deliver', 'Your team checks every code and number. You get the print file, the WhatsApp PDF and the source files.'),
        ],
      },
      pricePages: 24,
    },
    faq: [
      q('How much does tile catalog design cost in Morbi?', 'The total depends on the number of series, sizes and room photos. Send your series list on WhatsApp and you get a fixed quote before work starts.'),
      q('What is your contact number for catalog design in Morbi?', `Call or WhatsApp Coding Media on ${PHONE}, ${SITE.hours}. Send your series list or old catalog in the same chat and the quote comes back on WhatsApp.`),
      ownerQ,
      q('How do I choose the best catalog design company in Morbi?', 'Ask to see real catalogs the company has designed, check that it puts sizes, codes and packing details in one clear format, and get a fixed per-page price in writing. Also check that you get a print file, a WhatsApp PDF and the editable source files.'),
      q('Can you add packing and container details for export buyers?', 'Yes. Pieces per box, square metres per box, box weight and pallet or container loading can go on each series page or on one packing page at the back, using the figures you supply.'),
      q('Can you work with my printer in Morbi?', 'Yes. Tell us the printer, page size and paper, and the print file is set up to their needs. We can also send a light PDF for WhatsApp from the same design.'),
      q('Will tile colours look right in print?', 'Photos are matched to your samples as closely as screens allow. Printed colour also depends on paper and press, so check a printed proof for colour-critical series.'),
      q('How many pages does a tile catalog need?', 'It depends on your series. Most factories give each series one or two pages: a room photo, then the designs with codes, sizes and finishes. A range of 20 series usually lands between 24 and 48 pages, including the cover, index and packing table.'),
    ],
    related: ['catalog-design', 'tile-sanitaryware-catalog-design', 'morbi-brochure-design', 'morbi-website-development', 'morbi-packaging-design', 'morbi-digital-marketing'],
    portfolioSub: 'Real catalogs we designed for clients outside Morbi. Adarsh Udyog, a building material maker, is the closest to a tile catalog.',
    portfolio: [
      mock(M.adarshUdyog, 'Adarsh Udyog', 'Facade panel catalog, 36 patterns in six styles'),
      mock(M.agLight, 'AG Light', 'LED lighting catalog with codes and sizes'),
      mock(M.nakhtalLiving, 'Nakhtal Furniture', 'The Living Collection catalog'),
    ],
  }),

  // 2. Website development company in Morbi
  morbi('web', {
    id: 'morbi-website-development',
    parent: 'website-development',
    path: '/website-development-company-morbi/',
    name: 'Website Development Company in Morbi',
    lower: 'website development in Morbi',
    faqName: 'website development in Morbi',
    crumb: 'Websites in Morbi',
    footerLabel: 'Website development in Morbi',
    icon: 'Code',
    short: 'Websites for Morbi tile, sanitaryware and clock companies, with series pages and catalog downloads.',
    waTopic: 'a website for my Morbi company',
    ctaLabel: 'Website enquiry',
    pricing: {
      ...WEB,
      title: 'Website Development Company in Morbi | Coding Media',
      desc: `Looking for the best website company in Morbi for your tile business? Series pages, catalog downloads, export enquiries and WhatsApp. From ${inr(WEB.from)}.`,
    },
    portfolioT: ['Website', 'Portfolio', ''],
    h1: ['', 'Website Development Company', 'in Morbi'],
    intro: 'We build websites for Morbi ceramic and tile companies: series pages buyers can filter, catalog downloads, export enquiry forms and a WhatsApp button on every page.',
    points: ['Series pages with size and finish filters', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'SquaresFour', label: 'Series pages' },
      { icon: 'FilePdf', label: 'Catalog downloads' },
      { icon: 'WhatsappLogo', label: 'WhatsApp enquiries' },
    ],
    ogImage: '/brand/og/website-development.jpg',
    ogAlt: 'Business website on a laptop and phone, by Coding Media',
    about: {
      t: ['What the Best', 'Tile Company Websites in Morbi', 'Get Right'],
      sub: 'Who visits a ceramic company’s website, and what they look for.',
      paras: [
        'A Morbi tile company’s website is visited by dealers checking a new series, architects looking for a size and finish, and importers deciding whether to send an enquiry. All of them look for your ranges by size and finish, the catalog PDF, your certifications and a way to reach sales.',
        'We build the site around your series. Each one gets its own page with designs, sizes, finishes and a catalog download, and visitors can filter by size, finish and use, such as floor, wall or outdoor. Enquiries reach you on WhatsApp or by email, with the series name already in the message.',
        'We have built websites for manufacturers such as AS Technology and Aditya Enterprises, both live today. We have not yet built a website for a Morbi tile company. The work runs online from our Jaipur office.',
      ],
    },
    glanceWhat: 'Website design and development for Morbi ceramic, sanitaryware and clock companies',
    audience: 'Tile and sanitaryware makers, exporters, traders and clock brands in Morbi',
    types: {
      t: ['Websites We Build for', 'Morbi Companies', ''],
      sub: 'Pick the site that matches how you sell.',
      items: [
        g('SquaresFour', 'Tile manufacturer website', 'Series pages with designs, sizes and finishes, plus catalog downloads.'),
        g('Airplane', 'Export website', 'English site for importers with certifications, packing details and an enquiry form.'),
        g('BookOpen', 'Catalog website', 'Every design searchable by size, finish and use, with a code on each.'),
        g('Storefront', 'Dealer and showroom website', 'Ranges, showroom address, map and a dealer enquiry form.'),
        g('Clock', 'Wall clock brand website', 'Models with photos, sizes and colours for distributors and buyers.'),
        g('ArrowsClockwise', 'Website redesign', 'An old site rebuilt for phones, with your current series.'),
      ],
    },
    industriesSub: 'Morbi businesses we build websites for.',
    industries: {
      t: ['Websites for', 'Morbi Industries', ''],
      items: IND('vitrified', 'wall', 'sanitary', 'clocks', 'bags', 'traders'),
    },
    areas: areas('Websites for tile, sanitaryware and clock companies anywhere in Morbi.'),
    get: {
      sub: 'What goes on the site, so buyers can check your range before they call.',
      items: [
        g('SquaresFour', 'Series and product pages', 'Designs, sizes, finishes and codes for each range.'),
        g('MagnifyingGlass', 'Size and finish filters', 'Buyers narrow hundreds of designs down in a few taps.'),
        g('FilePdf', 'Catalog downloads', 'Each series or the full catalog as a PDF.'),
        g('WhatsappLogo', 'WhatsApp and enquiry forms', 'Enquiries arrive with the series name filled in.'),
        g('DeviceMobile', 'Phone-first design', 'Fast pages for dealers who browse on site.'),
        g('Target', 'Basic SEO setup', 'Titles, descriptions and a sitemap for each page.'),
      ],
    },
    inputs: [
      'Your series list with sizes, finishes and codes',
      'Product photos and room renders',
      'Catalog PDFs you want visitors to download',
      'Certifications, company details and your logo',
    ],
    costLead: 'The price depends on the number of series and designs, whether visitors can filter them, and how many catalog PDFs and enquiry forms you need.',
    costIncludes: 'design, development, series pages, catalog downloads, WhatsApp and enquiry forms, basic SEO setup and launch support',
    factors: [
      f('Layout', 'Number of pages'),
      f('SquaresFour', 'Series and designs'),
      f('MagnifyingGlass', 'Filters and search'),
      f('Translate', 'Export version'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Is Your Website Showing', 'Last Year’s Series', '?'], 'Dealers and importers check your website before they call, and an out-of-date site sends them to the next supplier.', [
      'Many ceramic company websites still show a few photos, an old catalog and a contact page that is hard to use on a phone.',
      'An importer comparing Morbi suppliers looks for current series, sizes, certifications and a clear way to ask for prices. If those are missing, they open the next supplier’s site.',
      'A site built around your series, with filters, catalog downloads and WhatsApp on every page, keeps the range current and gives buyers a quick way to ask for prices.',
    ], [r('SquaresFour', 'Current series online'), r('MagnifyingGlass', 'Designs easy to filter'), r('FilePdf', 'Catalogs ready to download'), r('WhatsappLogo', 'Enquiries on WhatsApp')]),
    own: {
      steps: {
        sub: 'How your tile range becomes a website buyers enquire from.',
        items: [
          s('Map the range', 'We list your series, sizes, finishes and catalog PDFs, and agree the pages and filters with you on a call.'),
          s('Design the series page', 'You approve the home page and one series page design before development starts.'),
          s('Build and load the designs', 'We build the site, add every series, connect WhatsApp and forms, and test it on phones.'),
          s('Launch and train', 'The site goes live, and your team is shown how to add new designs and catalogs.'),
        ],
      },
    },
    faq: [
      q('How much does a website for a Morbi tile company cost?', 'The total depends on the number of series and designs, the filters and the enquiry forms. You get a fixed quote on WhatsApp before work starts.'),
      q('Can my team add new designs every season?', 'Yes. At launch we show your team how to add a series, its designs and its catalog PDF. For bigger changes, send a message and you get a quote first.'),
      ownerQ,
      q('How do I choose the best website development company in Morbi?', 'Open live websites the company has built and try them on your phone. Check that it can show hundreds of designs with filters and catalog downloads, that the price is fixed before work starts, and that the domain and site stay in your name.'),
      q('Can buyers download our catalog from the website?', 'Yes. Each series page can carry its own PDF, and the full catalog can sit on a downloads page. If you want, visitors can leave their number before downloading.'),
      q('Do you build websites for export buyers?', 'Yes. Export sites are written in clear English, with certifications, packing details and an enquiry form up front. Other languages can be added if you supply the text.'),
      q('What is your contact number for website development in Morbi?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Share your current website or catalog and a quote follows on WhatsApp.`),
    ],
    related: ['website-development', 'catalog-website', 'morbi-digital-marketing', 'morbi-catalog-design', 'morbi-brochure-design', 'morbi-packaging-design'],
    portfolioSub: 'Live websites we built for manufacturers and other clients outside Morbi. Open any site to see how it works on a phone.',
    portfolio: liveSites('astechnology', 'adityaaem', 'softcomfort'),
  }),

  // 3. Brochure design services in Morbi
  morbi('design', {
    id: 'morbi-brochure-design',
    parent: 'brochure-design',
    path: '/brochure-design-services-morbi/',
    name: 'Brochure Design Services in Morbi',
    lower: 'brochure design in Morbi',
    faqName: 'brochure design in Morbi',
    crumb: 'Brochure design in Morbi',
    footerLabel: 'Brochure design in Morbi',
    icon: 'FileText',
    short: 'Company profiles, launch leaflets and trade fair brochures for Morbi companies.',
    waTopic: 'a brochure for my Morbi company',
    ctaLabel: 'Brochure enquiry',
    pricing: {
      ...BRO,
      title: 'Brochure Design Services in Morbi | Coding Media',
      desc: 'Looking for the best brochure designer in Morbi? Company profiles, launch leaflets and export brochures for ceramic companies, in print and as a WhatsApp PDF.',
    },
    portfolioT: ['Brochure Design', 'Portfolio', ''],
    h1: ['', 'Brochure Design Services', 'in Morbi'],
    intro: 'We design company profiles, new launch leaflets and trade fair brochures for Morbi ceramic companies, as a print file and a WhatsApp PDF from one design.',
    points: ['Company profiles and launch leaflets', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Buildings', label: 'Company profile' },
      { icon: 'Sparkle', label: 'New launches' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/brochure-design.jpg',
    ogAlt: 'Helium Foils product brochure designed by Coding Media: cover page between two inside pages',
    about: {
      t: ['What the Best', 'Morbi Company Brochures', 'Do'],
      sub: 'Where a brochure fits next to your full catalog.',
      paras: [
        'Your catalog lists every design. A brochure covers the company itself: your plant, capacity, product range, certifications and export markets, in a few pages. Morbi companies use one at trade fairs, in dealer meetings and as the first PDF they send an importer.',
        'We also design short leaflets for a new size or finish, dealer scheme flyers and brochures for sanitaryware and wall clock ranges. Each one comes as a print file and a light PDF that opens quickly on WhatsApp.',
        'Our brochure work so far is for clients outside Morbi, including Helium Foils, Microtek Transformers and Seizo Technology Solutions. We plan the pages with you over WhatsApp and calls from our Jaipur office.',
      ],
    },
    glanceWhat: 'Brochure and company profile design for Morbi ceramic, sanitaryware and clock companies',
    audience: 'Tile and sanitaryware makers, exporters, traders and clock brands in Morbi',
    types: {
      t: ['Brochures We Design for', 'Morbi Companies', ''],
      sub: 'Short documents for the moments a full catalog is too much.',
      items: [
        g('Buildings', 'Company profile', 'Plant, capacity, range, certifications and export markets in a few pages.'),
        g('Sparkle', 'New launch leaflet', 'One or two pages for a new size, finish or series.'),
        g('Presentation', 'Trade fair brochure', 'A short brochure for your stall, with a QR code to the full catalog.'),
        g('Airplane', 'Export brochure', 'Clear English pages for importers, with markets and packing details.'),
        g('Receipt', 'Dealer scheme flyer', 'Offers and schemes for dealers, easy to update each season.'),
        g('Bathtub', 'Sanitaryware and clock brochures', 'Ranges with photos, sizes and codes.'),
      ],
    },
    industriesSub: 'Morbi businesses we design brochures for.',
    industries: {
      t: ['Brochures for', 'Morbi Industries', ''],
      items: IND('vitrified', 'wall', 'sanitary', 'clocks', 'bags', 'traders'),
    },
    areas: areas('Brochure and company profile design for businesses across Morbi.'),
    get: {
      sub: 'One design, ready for print and for WhatsApp.',
      items: [
        g('ListChecks', 'Page plan', 'A page-by-page outline agreed with you before design starts.'),
        g('PencilSimple', 'Help with the text', 'Your notes shaped into short, clear English.'),
        g('Printer', 'Print-ready brochure PDF', 'CMYK with bleed, set up for your printer.'),
        g('DeviceMobile', 'WhatsApp PDF', 'A light copy with clickable phone and email links.'),
        g('QrCode', 'QR code to your catalog', 'Takes a buyer from the brochure to the full catalog.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for updates.'),
      ],
    },
    inputs: [
      'Company details: plant, capacity, range and markets',
      'Certifications and test reports you can show',
      'Plant, product and room photos',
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
    problem: P(['Does Your Company Profile', 'Win the First Meeting', '?'], 'Importers and big dealers often see your brochure before they see your factory.', [
      'Many Morbi company profiles are long paragraphs and stock photos, with the facts buyers care about buried on the last page.',
      'A buyer comparing suppliers wants capacity, sizes, certifications, export markets and a contact person within a minute. If those are hard to find, the brochure gets set aside.',
      'A planned brochure puts those facts first and keeps each page short. The same file then works at a fair stall and as a WhatsApp PDF.',
    ], [r('SealCheck', 'Facts and certifications first'), r('FileText', 'Short, clear pages'), r('QrCode', 'Link to the full catalog'), r('WhatsappLogo', 'PDF that opens fast')]),
    own: {
      steps: {
        sub: 'How your company story becomes a brochure buyers keep.',
        items: [
          s('Agree the page plan', 'On a call or chat we list what each page covers: company, plant, range, quality and contact.'),
          s('Shape the text', 'Your notes become short English text, and you approve it before design.'),
          s('Design and revise', 'You see the full brochure and send changes on WhatsApp until it is right.'),
          s('Deliver both files', 'You get the print file, the WhatsApp PDF and the source files.'),
        ],
      },
    },
    faq: [
      q('How much does brochure design cost in Morbi?', 'The total depends on the number of pages, the writing help you need and photo editing. You get a fixed quote on WhatsApp before work starts.'),
      q('What is the difference between a brochure and a catalog?', 'A catalog lists every design with codes and sizes. A brochure is a few pages about your company and range, sent before the first meeting or handed out at a fair. Many Morbi companies order both in the same style.'),
      ownerQ,
      q('How do I choose the best brochure designer in Morbi?', 'Look at real brochures and company profiles the designer has made, ask whether they help with the text, and check that you get both a print file and a WhatsApp PDF. A fixed quote and editable source files are worth asking for too.'),
      q('Can you write the text for our company profile?', 'Yes. Send notes, a voice message or your old profile, and we write the text in short, plain English for you to check before design starts.'),
      q('Can the brochure link to our full catalog?', 'Yes. A QR code and a link can open your catalog PDF or website, so the brochure stays short.'),
      q('What is your contact number for brochure design in Morbi?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Send your old brochure or notes in the chat for a quote.`),
    ],
    related: ['brochure-design', 'company-profile-design', 'morbi-catalog-design', 'morbi-packaging-design', 'morbi-website-development', 'morbi-digital-marketing'],
    portfolioSub: 'Brochures and company profiles we designed for clients outside Morbi.',
    portfolio: [
      mock(M.heliumFoils, 'Helium Foils', 'Product brochure with a company profile section'),
      mock(M.seizo, 'Seizo Technology Solutions', 'Company profile for a sheet metal maker'),
      mock(M.microtek, 'Microtek Transformers', 'Company and product brochure'),
    ],
  }),

  // 4. Digital marketing agency in Morbi
  morbi('marketing', {
    id: 'morbi-digital-marketing',
    parent: 'seo',
    path: '/digital-marketing-agency-morbi/',
    name: 'Digital Marketing Agency in Morbi',
    lower: 'digital marketing in Morbi',
    faqName: 'digital marketing in Morbi',
    crumb: 'Digital marketing in Morbi',
    footerLabel: 'Digital marketing in Morbi',
    icon: 'Megaphone',
    short: 'SEO, Google Business Profile, social media and Google Ads for Morbi tile and ceramic companies.',
    waTopic: 'digital marketing for my Morbi company',
    ctaLabel: 'Marketing enquiry',
    pricing: {
      ...SEO,
      costLine: `SEO and GEO plans for Morbi companies start from ${inr(SEO.from)} a month.`,
      title: 'Digital Marketing Agency in Morbi for Tile Companies',
      desc: `Looking for the best digital marketing agency in Morbi? SEO, Google Business Profile, social media and Google Ads for tile companies. From ${inr(SEO.from)} a month.`,
    },
    h1: ['', 'Digital Marketing Agency', 'in Morbi'],
    intro: 'We run SEO, Google Business Profile, social media and Google Ads for Morbi tile and ceramic companies, so buyers searching for your sizes and series can find you.',
    points: ['SEO for series and size searches', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'MagnifyingGlass', label: 'SEO' },
      { icon: 'MapPin', label: 'Google Business Profile' },
      { icon: 'InstagramLogo', label: 'Social media' },
    ],
    ogImage: '/brand/og/seo.jpg',
    ogAlt: 'SEO and digital marketing service by Coding Media',
    about: {
      t: ['How the Best', 'Morbi Tile Brands', 'Get Found Online'],
      sub: 'Who searches for Morbi tiles online, and how we help them find you.',
      paras: [
        'A dealer in another state types a size and finish into Google. An architect looks for a slab or a wall tile series, and an importer searches for tile manufacturers in Morbi. Digital marketing puts your company in those results and turns the visit into an enquiry.',
        'For Morbi companies we start with SEO on your website, built around your series, sizes and finishes, and your Google Business Profile for the factory and showroom. Social media shows new designs to dealers and architects, and Google Ads can bring export or dealer enquiries for chosen sizes and markets.',
        'You get a monthly report on what was done and what changed. We do not promise a top ranking, because no agency controls Google’s results. The work runs online from our Jaipur office.',
      ],
    },
    glanceWhat: 'SEO, Google Business Profile, social media and Google Ads for Morbi companies',
    audience: 'Tile and sanitaryware makers, exporters, traders and clock brands in Morbi',
    types: {
      t: ['Digital Marketing Services for', 'Morbi Companies', ''],
      sub: 'Pick the channels that match the buyers you want.',
      items: [
        g('MagnifyingGlass', 'SEO for tile searches', 'Pages for each series, size and finish that buyers search for.'),
        g('MapPin', 'Google Business Profile', 'Factory and showroom listings with photos, products and reviews from real customers.'),
        g('InstagramLogo', 'Social media for new designs', 'Posts and reels of new series for dealers, architects and builders.'),
        g('Target', 'Google Ads for enquiries', 'Ads for chosen sizes, states or export markets, with a set monthly budget.'),
        g('Robot', 'GEO for AI search', 'Clear answers and structured data so AI tools can understand your company.'),
        g('ChartBar', 'Monthly reports', 'What was done, what changed and what comes next.'),
      ],
    },
    industriesSub: 'Morbi businesses we market online.',
    industries: {
      t: ['Digital Marketing for', 'Morbi Industries', ''],
      items: IND('vitrified', 'wall', 'sanitary', 'clocks', 'bags', 'traders'),
    },
    areas: areas('Digital marketing for companies in every part of Morbi.'),
    get: {
      sub: 'What a monthly plan covers, agreed before work starts.',
      items: [
        g('MagnifyingGlass', 'Keyword and competitor review', 'The searches your buyers use, and the Morbi brands ranking for them.'),
        g('Article', 'Series and size pages', 'Pages written for the sizes and finishes buyers search.'),
        g('MapPin', 'Google Business Profile upkeep', 'Photos, products and posts kept current.'),
        g('InstagramLogo', 'Social posts and reels', 'New designs shown the way dealers see them.'),
        g('Target', 'Ad campaigns', 'Set up and tuned if Google Ads are part of the plan.'),
        g('ChartBar', 'Monthly report', 'Plain numbers on visits, calls and enquiries.'),
      ],
    },
    inputs: [
      'Your website and Google Business Profile access',
      'The series, sizes and markets you want to sell more of',
      'Morbi competitors you watch',
      'Photos and videos of new designs',
    ],
    costLead: 'The price depends on the channels in your plan, the number of series and markets you target and how much content is needed each month. Ad spend is paid by you to Google and is separate from our fee.',
    costIncludes: 'planning, the agreed monthly work, content for the chosen channels and a monthly report',
    factors: [
      f('Megaphone', 'Channels in the plan'),
      f('SquaresFour', 'Series and sizes targeted'),
      f('Globe', 'Markets targeted'),
      f('Article', 'Content each month'),
      f('Target', 'Ad budget'),
    ],
    problem: P(['Do Buyers Find', 'Another Morbi Brand', 'First?'], 'Hundreds of Morbi companies sell similar sizes, and buyers usually enquire with the ones they find first.', [
      'Many ceramic company websites have one page for all products, an old Google listing and social accounts that post rarely.',
      'When a dealer or importer searches for a size, finish or tile manufacturer in Morbi, those companies do not appear, so the enquiry goes to a competitor.',
      'Pages for each series, a current Google Business Profile and regular posts of new designs give buyers more ways to find you and a reason to call.',
    ], [r('MagnifyingGlass', 'Found for series searches'), r('MapPin', 'Listing kept current'), r('InstagramLogo', 'New designs seen by dealers'), r('ChartBar', 'A clear monthly report')]),
    own: {
      steps: {
        sub: 'How a monthly plan starts for a Morbi company.',
        items: [
          s('Review your presence', 'We check your website, Google listing and social accounts, and the Morbi brands you compete with.'),
          s('Agree the plan', 'You approve the channels, the series and markets to target, and the monthly work.'),
          s('Do the work', 'Pages, listings, posts and ads go live each month, with your approval for anything public.'),
          s('Report and adjust', 'A monthly report shows calls, enquiries and changes, and the next month’s plan follows.'),
        ],
      },
    },
    faq: [
      q('How much does digital marketing cost for a Morbi company?', 'The total depends on the channels, the series and markets you target and the content needed each month. Ad spend is separate and paid to Google. You get a fixed monthly quote first.'),
      q('Can you get my company to the top of Google in Morbi?', 'No one can honestly guarantee a ranking. We build pages for the searches your buyers use, keep your Google Business Profile current and report the results every month, so you can see what is working.'),
      ownerQ,
      q('How do I choose the best digital marketing agency in Morbi?', 'Ask what work is done each month, how results are reported, and whether your accounts stay in your name. Be careful with any agency that guarantees a number one ranking, because nobody controls Google’s results.'),
      q('Which channel should a tile company start with?', 'Most start with SEO on the website and the Google Business Profile, because buyers search before they call. Social media helps show new designs, and Google Ads suit companies that want enquiries from chosen states or countries quickly.'),
      q('Do we keep our accounts if we stop?', 'Yes. Your website, Google listing and ad and social accounts stay in your name, and you keep access if the plan ends.'),
      q('What is your contact number for digital marketing in Morbi?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Share your website and the markets you want, and a plan and quote follow.`),
    ],
    related: ['seo', 'social-media', 'google-ads', 'morbi-website-development', 'morbi-catalog-design', 'morbi-brochure-design'],
  }),

  // 5. Tile box and packaging design in Morbi
  morbi('design', {
    id: 'morbi-packaging-design',
    parent: 'packaging-design',
    path: '/packaging-design-services-morbi/',
    name: 'Packaging Design Services in Morbi',
    lower: 'packaging design in Morbi',
    faqName: 'packaging design in Morbi',
    crumb: 'Packaging design in Morbi',
    footerLabel: 'Packaging design in Morbi',
    icon: 'Package',
    short: 'Tile box, sanitaryware carton and wall clock box design for Morbi manufacturers.',
    waTopic: 'packaging design for my Morbi company',
    ctaLabel: 'Packaging enquiry',
    pricing: {
      ...PACK,
      title: 'Tile Box & Packaging Design in Morbi | Coding Media',
      desc: 'Looking for the best packaging designer in Morbi? Tile boxes with size, grade and shade marks, sanitaryware cartons and wall clock boxes, ready for print.',
    },
    portfolioT: ['Packaging Design', 'Portfolio', ''],
    h1: ['', 'Tile Box and Packaging Design', 'in Morbi'],
    intro: 'We design tile boxes, sanitaryware cartons and wall clock boxes for Morbi factories, with your brand, size, grade and shade marks set on your box maker’s dieline.',
    points: ['Size, grade and shade marks on every box', `Call or WhatsApp ${PHONE}`],
    badges: [
      { icon: 'Package', label: 'Tile boxes' },
      { icon: 'Clock', label: 'Clock boxes' },
      { icon: 'Printer', label: 'Print-ready files' },
    ],
    ogImage: '/brand/og/packaging-design.jpg',
    ogAlt: 'Cleome skincare gift box and product packaging designed by Coding Media',
    about: {
      t: ['What the Best', 'Tile Boxes in Morbi', 'Show'],
      sub: 'What a tile box carries besides your tiles.',
      paras: [
        'A tile box is read in a warehouse, on a truck and at a dealer’s shop. It needs your brand, the size, finish and grade, and space to mark the shade and batch, plus the pieces, square metres and weight per box. Export boxes also need the country of origin and any marks your importer asks for.',
        'We design these as a set: one layout that changes size, grade and series without a new design each time, set up on your box maker’s dieline and for the print method they use. We also design sanitaryware cartons and printed boxes for Morbi’s wall clock makers.',
        'Our published packaging work is for skincare, haircare and food brands such as Cleome, Earth Shine and One Mint. We have not yet published tile box work. Files are shared over WhatsApp from our Jaipur office.',
      ],
    },
    glanceWhat: 'Tile box, sanitaryware carton, wall clock box and label design for Morbi companies',
    audience: 'Tile and sanitaryware makers, exporters and clock brands in Morbi',
    types: {
      t: ['Packaging We Design for', 'Morbi Companies', ''],
      sub: 'Boxes and labels for the products Morbi ships.',
      items: [
        g('Package', 'Tile boxes', 'Corrugated boxes with brand, size, finish, grade and shade and batch marking space.'),
        g('Airplane', 'Export tile boxes', 'Boxes with country of origin and the marks your importer needs.'),
        g('Bathtub', 'Sanitaryware cartons', 'Cartons with model, code and handling marks.'),
        g('Clock', 'Wall clock boxes', 'Printed boxes for clock ranges, from plain to gift packs.'),
        g('Tag', 'Box labels and stickers', 'Labels for grade, shade, batch and dealer details.'),
        g('ArrowsClockwise', 'Box redesign', 'Old boxes redrawn when the original files are lost.'),
      ],
    },
    industriesSub: 'Morbi businesses we design packaging for.',
    industries: {
      t: ['Packaging for', 'Morbi Industries', ''],
      items: IND('vitrified', 'wall', 'floor', 'sanitary', 'clocks', 'traders'),
    },
    areas: areas('Box and label design for factories across Morbi.'),
    get: {
      sub: 'Files set up so your box maker can print straight away.',
      items: [
        g('PencilRuler', 'Artwork on your dieline', 'Set on the dieline your box maker sends.'),
        g('Stack', 'Box set by size and grade', 'One layout with the variants your range needs.'),
        g('Table', 'Packing details panel', 'Pieces, square metres and weight per box, from your figures.'),
        g('Printer', 'Print-ready files', 'Set up for the print method and colours your box maker uses.'),
        g('Tag', 'Matching labels', 'Grade and shade stickers in the same style.'),
        g('FolderOpen', 'Editable source files', 'Yours to keep for new sizes.'),
      ],
    },
    inputs: [
      'Box sizes and the dieline from your box maker',
      'Sizes, finishes and grades you ship',
      'Packing details per box',
      'Your logo and current box photos',
    ],
    costLead: 'The price depends on the number of box sizes and variants, the marks each one needs and whether labels are part of the job.',
    costIncludes: 'artwork on your dieline, the variants for each size and grade, print-ready files and editable source files',
    factors: [
      f('Package', 'Box sizes'),
      f('Stack', 'Grades and variants'),
      f('Airplane', 'Export marks'),
      f('Tag', 'Labels needed'),
      f('Clock', 'Your deadline'),
    ],
    problem: P(['Do Your Boxes Cause', 'Wrong Dispatches', '?'], 'When boxes look alike, the wrong size or grade goes on the truck.', [
      'Many tile boxes use the same print for every size and grade, with details written by hand or stamped in a small corner.',
      'In a busy warehouse that leads to mixed shades and wrong grades on a load, and the dealer finds out when the boxes are opened on site.',
      'A box set with clear size, grade and shade areas in the same place on every box makes loading easier to check and looks better at the dealer’s shop.',
    ], [r('Package', 'Sizes easy to tell apart'), r('Tag', 'Grade and shade marked clearly'), r('Truck', 'Fewer loading mistakes'), r('Storefront', 'A box that shows your brand')]),
    own: {
      steps: {
        sub: 'How your box range goes from sizes and grades to print files.',
        items: [
          s('Collect dielines and marks', 'Your box maker’s dielines and the marks each size and grade needs.'),
          s('Design the master box', 'One design for the largest size, approved by you on WhatsApp.'),
          s('Make the variants', 'Every size, grade and export version built from the master.'),
          s('Check and hand over', 'Your team checks text and marks, then your box maker gets print-ready files.'),
        ],
      },
    },
    faq: [
      q('How much does tile box design cost in Morbi?', 'The total depends on the number of box sizes, grades and export versions. You get a fixed quote on WhatsApp before work starts.'),
      q('Can you work with my box maker’s dieline?', 'Yes. Send the dieline your box maker uses and we set the artwork on it for their print method. If you do not have one, ask them for it first.'),
      ownerQ,
      q('How do I choose the best packaging designer in Morbi?', 'Check real packaging the designer has made, confirm they can work on your box maker’s dieline, and ask how they handle sizes, grades and export marks across a range. Get a fixed quote and the editable source files.'),
      q('Do you print the boxes?', 'No. We design the artwork and send print-ready files to you or your box maker in Morbi, who prints and makes the boxes.'),
      q('Can you design boxes for export?', 'Yes. Export boxes carry the country of origin and the marks your importer asks for. Send the importer’s requirements with the order.'),
      q('What is your contact number for packaging design in Morbi?', `Call or WhatsApp ${PHONE}, ${SITE.hours}. Send a photo of your current box and the sizes you ship for a quote.`),
    ],
    related: ['packaging-design', 'label-design', 'morbi-catalog-design', 'morbi-brochure-design', 'morbi-website-development', 'morbi-digital-marketing'],
    portfolioSub: 'Packaging we designed for skincare, haircare and food brands outside Morbi.',
    portfolio: [
      pack('cleome-skincare-gift-box-packaging', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', 'Cleome', 'Skincare gift box, bottle, tube and jar'),
      pack('earth-shine-nano-plastia-bottles-on-podium', 'Earth Shine Nano Plastia hair treatment bottles designed by Coding Media', 'Earth Shine', 'Hair treatment bottle range'),
      pack('one-mint-mouth-freshener-sachets', 'One Mint mouth freshener sachets designed by Coding Media', 'One Mint', 'Mouth freshener sachets'),
    ],
  }),
]
