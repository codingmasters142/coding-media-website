// Copy and SEO data for the Online Catalog Designing Service page
// (/online-catalog-designing-service/, a live indexed URL: keep the URL and the H1).
// Rewritten on 3 Dec 2026 to the owner's service page master prompt and run
// through the humanizer skill. Facts only from the business brief and the real
// case studies in projects.js: since 2017, Jaipur, WhatsApp number, what is
// included. No prices, timelines, reviews or client counts.
import { quickAnswers } from './services/answers'
import { ROUTES, SITE } from './site'
import { PROJECTS } from './projects'

// Search intent: commercial. A business owner or marketing manager looking for
// a studio to design a product catalog for print and WhatsApp PDF, working
// online. Primary keyword: online catalog designing service. Secondary:
// catalog design service, product catalog design, PDF catalog design, digital
// catalog for WhatsApp, catalog design company (in title, meta, intro and
// a heading since 13 Dec 2026, owner), catalog redesign.
// Kept apart from /brochure-design-service/ (company profiles and brochures)
// and /catalog-website-development-service/ (catalog as a website).
export const CATALOG_SEO = {
  path: '/online-catalog-designing-service/',
  title: 'Catalog Design Company & Services in India | ₹959/Page',
  description:
    'Catalog design company for manufacturers and exporters in India. Product catalog design services at ₹959 per page, with print file and WhatsApp PDF. Get a quote.',
  // Real catalog from the AG Light case study, cropped to 1200x630.
  image: '/brand/og/online-catalog-designing-service.jpg',
  imageAlt: 'AG Light LED lighting catalog designed by Coding Media: cover page between two product table pages',
}

// H1 and schema name (owner's keyword plan, 4 Dec 2026). The URL stays the
// same; "online catalog designing service" is kept in the intro.
export const CATALOG_NAME = 'Product Catalog Design Services in India'

// Price and delivery time (owner, 4 Dec 2026). ₹959 is the rate per page
// (owner's keyword plan: "catalog design price per page").
const PER_PAGE = 959
const inr = (n) => `₹${n.toLocaleString('en-IN')}`
export const CATALOG_PRICE = { from: PER_PAGE, per: 'page', label: `${inr(PER_PAGE)} per page`, timeLabel: 'Delivery from 1 week' }

// Worked example for "8 page product catalog design cost". The total is the
// page rate times the pages; nothing else is added.
export const CATALOG_PACKAGE = {
  title: '8-page product catalog',
  pages: 8,
  rate: PER_PAGE,
  total: PER_PAGE * 8,
  rateLabel: inr(PER_PAGE),
  totalLabel: inr(PER_PAGE * 8),
  plan: [
    { pages: 'Page 1', text: 'Front cover with your logo and product photos' },
    { pages: 'Page 2', text: 'About the company, certifications and product index' },
    { pages: 'Pages 3 to 7', text: 'Five product pages with photos, codes, sizes and prices' },
    { pages: 'Page 8', text: 'Back cover with phone, WhatsApp, email and address' },
  ],
  includes: ['Print-ready PDF', 'WhatsApp PDF', 'Photo cleanup', 'Editable source files'],
  sizes: [4, 8, 12, 16, 24].map((n) => ({ pages: n, total: inr(PER_PAGE * n) })),
}

export const CATALOG_HERO = {
  // Kept short on purpose (owner, 3 Dec 2026): one short paragraph, three points.
  intro:
    'Coding Media is a catalog design company with an online catalog designing service for manufacturers, wholesalers and exporters across India. You get a print-ready catalog and a PDF to send on WhatsApp.',
  points: ['Delivery from 1 week', 'Print-ready file and WhatsApp PDF', 'Product pages with codes, sizes and prices'],
  image: {
    // Real client work (owner, 4 Dec 2026: the old magazine mockup was not a catalog).
    src: '/portfolio/mockups/ag-light-catalogue.webp',
    width: 800,
    height: 533,
    alt: 'AG Light LED lighting product catalog designed by Coding Media: printed catalog covers',
  },
  // Closing CTA picture: another real catalog from our portfolio.
  ctaImage: {
    src: '/portfolio/mockups/nakhtal-living.webp',
    alt: 'Nakhtal Furniture The Living Collection catalog designed by Coding Media',
    width: 800,
    height: 533,
  },
}

export const CATALOG_ABOUT = {
  t: ['What Is', 'Online Catalog Design', '?'],
  sub: 'A plain answer, and where a finished catalog gets used.',
  paras: [
    'Online catalog design is the layout of your products, photos, codes, sizes and prices into a printed book or PDF, done by a design studio over the internet. Buyers browse it, compare products and order from it. A good catalog answers most of their questions before they pick up the phone.',
    'Manufacturers, wholesalers, exporters and distributors usually need one when the range grows past what a few WhatsApp photos or a price sheet can show. Sales teams take it to meetings, dealers keep it at the counter and overseas buyers read it before a trade fair.',
    'Most of the work is order and repetition. Each product sits in the same grid, with its photo, code, size and price in the same spot, so buyers learn the layout once. Coding Media works from Jaipur and runs the whole job online, so a business in Mumbai, Delhi, Pune, anywhere in Rajasthan or outside India gets the same process.',
    'You get the finished design twice: a print-ready file for your printer and a light PDF for WhatsApp, email and your website.',
  ],
}

// Real catalog work from projects.js, shown in the page's portfolio. Plain
// cards with no link: visitors enquire on WhatsApp instead (owner, 6 Dec 2026).
export const CATALOG_CASE_STUDIES = {
  t: ['Catalog Design', 'Portfolio', ''],
  sub: 'Real catalogs Coding Media designed for manufacturers and suppliers. Like what you see? Send your requirement on WhatsApp for a price.',
  items: PROJECTS.filter((p) => p.page?.kind === 'Catalog').map((p) => ({
    slug: p.slug,
    title: p.title,
    industry: p.industry,
    cover: p.cover,
  })),
}

export const CATALOG_OFFERS = {
  t: ['Types of', 'Catalog Design', ''],
  sub: 'Pick the format your buyers use. Many clients order a print catalog and a WhatsApp PDF together.',
  items: [
    { icon: 'BookOpen', title: 'Product catalogs', text: 'Product pages with photos, codes, sizes and prices in one grid that repeats page after page, so buyers can scan a large range quickly.' },
    { icon: 'Handshake', title: 'B2B and wholesale catalogs', text: 'Codes, pack sizes, minimum order quantities and dealer details laid out for trade buyers who reorder, with the wholesale rates kept in a separate price list if you prefer.' },
    { icon: 'Gear', title: 'Industrial and technical catalogs', text: 'Machines, parts and materials with specification tables and model numbers that engineers and purchase teams can compare side by side.', to: '/industrial-catalogue-design-service/' },
    { icon: 'Globe', title: 'Export catalogs', text: 'Clear English layouts for importers and trade fairs, with your company profile, certifications and export markets on the opening pages.' },
    { icon: 'DeviceMobile', title: 'Digital and interactive e-catalogs', text: 'Screen-first catalogs for buyers who never see paper. Covered on its own page, with formats and prices.', to: '/digital-catalog-design-service/' },
    { icon: 'WhatsappLogo', title: 'WhatsApp product catalogs', text: 'Every print catalog also comes as a smaller copy for dealers to forward from their phones.' },
    { icon: 'Receipt', title: 'Price lists and price guides', text: 'Codes and rates in tables that are easy to update each season, sent with your catalog or on their own to dealers.' },
    { icon: 'Layout', title: 'Modern and minimalist layouts', text: 'Clean pages with more white space, fewer colours and one strong photo per product, for a new catalog or a redesign of an old, cluttered one.' },
    { icon: 'Diamond', title: 'Luxury catalogs and lookbooks', text: 'Fewer products per page and bigger photos, for premium ranges. Covered on its own page.', to: '/luxury-catalog-lookbook-design-service/' },
  ],
}

export const CATALOG_INDUSTRIES = {
  t: ['Catalog Design for', 'Every Industry', ''],
  sub: 'Industries where a clear product catalog does most of the selling, including the ones in our case studies.',
  note: 'Not on the list? Send your product list anyway. Every range gets the same approach: clear photos, the right product details and an easy way to order.',
  items: [
    { icon: 'Gear', label: 'Industrial machinery', text: 'Machines and components with technical tables, models and capacities, like the AS Technology jewellery machinery catalog.' },
    { icon: 'Factory', label: 'Steel fabrication and material handling', text: 'Storage, racks, trolleys and pallets shown as labelled photo grids, like the Aditya Enterprises catalog.' },
    { icon: 'Lightbulb', label: 'Lighting', text: 'Light series with size, wattage and fitting tables, like the AG Light LED lighting catalog.' },
    { icon: 'Buildings', label: 'Architecture and building materials', text: 'Facade panels, tiles and finishes by style and material, like the Adarsh Udyog facade catalog.' },
    { icon: 'TShirt', label: 'Textiles and fabrics', text: 'Fabric ranges by structure, weight and composition, like the Maral Overseas knitted fabric catalog.' },
    { icon: 'Bed', label: 'Home textiles and furnishing', text: 'Rugs, bedding and furnishings with sizes, colours and materials, like the Tri6 bath rug catalog.' },
    { icon: 'Pill', label: 'Pharma and packaging', text: 'Packaging materials and product lists with specification tables for pharma buyers and distributors.' },
    { icon: 'Armchair', label: 'Furniture', text: 'Sofas, beds, tables and office furniture with finishes, dimensions and model codes.' },
    { icon: 'Diamond', label: 'Jewellery', text: 'Gold, silver and diamond designs with design codes, weight and purity for retailers.' },
    { icon: 'Car', label: 'Auto parts', text: 'Spare parts listed by vehicle, part number and fitment so dealers find the right item fast.' },
    { icon: 'Television', label: 'Electronics and CCTV', text: 'TVs, cameras and accessories with model numbers and key specifications.' },
    { icon: 'ShoppingCart', label: 'FMCG and food products', text: 'Packaged goods with variants, pack sizes, MRP and case quantities for distributors.' },
    { icon: 'Drop', label: 'Cosmetics and personal care', text: 'Beauty and care products with variants, pack sizes and ingredients.' },
    { icon: 'Handbag', label: 'Handicrafts and home decor', text: 'Handmade and decor products with sizes, materials and MOQ for export buyers.' },
    { icon: 'Wrench', label: 'Hardware and tools', text: 'Hardware items with part codes, sizes and pack quantities for dealers.' },
    { icon: 'Airplane', label: 'Exporters and importers', text: 'English catalogs for overseas buyers, sourcing agents and trade fairs.' },
  ],
}

export const CATALOG_WHY = {
  t: ['Why Choose', 'Coding Media', 'as Your Catalog Design Company?'],
  sub: 'What you can expect when Coding Media designs your catalog.',
  items: [
    { icon: 'BookOpen', title: 'Real catalogs you can check', text: 'Six catalog case studies on this site show the actual pages, from LED lighting to steel fabrication, so you can judge the work before you call.' },
    { icon: 'SquaresFour', title: 'Layouts built for buyers', text: 'Product grids, codes and prices sit in the same place on every page, so buyers can scan them quickly, even on a small phone.' },
    { icon: 'CalendarCheck', title: 'Designing since 2017', text: 'Coding Media has designed for businesses in Jaipur and across India since 2017, from one-page price lists to full product catalogs.' },
    { icon: 'Printer', title: 'Print and digital together', text: 'One design is delivered as a print file for your press and a light PDF for WhatsApp, so both versions always match.' },
    { icon: 'WhatsappLogo', title: 'Everything on WhatsApp', text: 'Send content, feedback and approvals on WhatsApp from anywhere. Photos and voice notes work too, so nothing gets lost in long email threads.' },
    { icon: 'FolderOpen', title: 'Files you keep', text: 'You get the editable source files, so prices and new products can be updated later without designing the catalog again.' },
  ],
}

export const CATALOG_STEPS = {
  t: ['How Our Catalog Design', 'Process', 'Works'],
  sub: 'Six steps from your product list to final files, all done online.',
  items: [
    { title: 'Share your product list', text: 'Send your product list, photos, logo and any old catalog on WhatsApp or email. Excel sheets and rough notes are fine.' },
    { title: 'Plan the pages', text: 'Products are grouped the way your buyers look for them, and every page gets a fixed spot for the photo, code, size and price.' },
    { title: 'First design', text: 'You see the cover and the first product pages, so the style is agreed before every page is laid out.' },
    { title: 'Full catalog layout', text: 'Every product goes into the agreed grid, with photo cleanup, specification tables and the contact pages added.' },
    { title: 'Review and changes', text: 'You check the drafts on WhatsApp and send corrections. The design is revised until you are happy with it.' },
    { title: 'Final files', text: 'You get the print-ready PDF, the light WhatsApp PDF and the editable source files to keep.' },
  ],
}

export const CATALOG_DELIVERABLES = {
  t: ["What's Included in Our", 'Catalog Design', '?'],
  sub: 'You get two versions of the same design, one for the printer and one for phones, so buyers see the same catalog on paper and on WhatsApp.',
  items: [
    { icon: 'Printer', title: 'Print-ready catalog PDF', text: 'A CMYK file with bleed, set up so you can send it to any printer you already use for catalog printing.' },
    { icon: 'DeviceMobile', title: 'Digital catalog for WhatsApp', text: 'A light PDF of the same design that opens quickly on a phone and is easy to share on WhatsApp or email.' },
    { icon: 'Link', title: 'Clickable contact links', text: 'Buyers tap once to call, send a WhatsApp message, email you or open your website from any page of the catalog.' },
    { icon: 'BookOpen', title: 'Cover and back cover', text: 'A front and back cover designed to match the inside pages, with your logo, brand colours and contact details.' },
    { icon: 'FolderOpen', title: 'Editable source files', text: 'The working design files are yours to keep, so you can change prices or add new products later.' },
    { icon: 'Image', title: 'Product photo cleanup', text: 'Cropping, straightening and colour correction so every product photo looks consistent from the first page to the last.' },
  ],
}

// Section 09 of the master prompt: one real customer problem, unique to this page.
export const CATALOG_PROBLEM = {
  t: ['Is Your Catalog', 'Losing Buyers', '?'],
  sub: 'A messy catalog costs orders quietly. Here is why it happens and how a planned catalog fixes it.',
  paras: [
    'Most catalogs grow one product at a time. New items go wherever there is space, codes jump around the page and prices live in a separate sheet. Nobody planned it as a system, so every update makes it a little harder to read.',
    "Buyers notice first. They can't find the product they want, so they message you to ask, or they open a competitor's catalog that is easier to read. Your sales team answers the same questions every day, and a heavy PDF often won't open on a buyer's phone.",
    'A planned catalog fixes the cause. Products are grouped the way buyers look for them, every page follows one grid and the PDF is sized for WhatsApp. When prices change, you update one file instead of patching pages.',
  ],
  resultsTitle: 'What changes with a planned catalog',
  results: [
    { icon: 'MagnifyingGlass', label: 'Products easy to find by group and code' },
    { icon: 'ListChecks', label: 'Code, size and price in the same spot on every page' },
    { icon: 'DeviceMobile', label: 'A PDF that opens quickly on any phone' },
    { icon: 'ArrowsClockwise', label: 'One file to update when prices change' },
  ],
}

export const CATALOG_COST = {
  t: ['Catalog Design', 'Price Per Page', 'in India'],
  sub: 'What one page costs, what an 8-page catalog costs, and what changes the total.',
  paras: [
    'Catalog design at Coding Media costs ₹959 per page, and a short catalog is delivered from 1 week. The total is the page rate times your number of pages, so an 8-page product catalog costs ₹7,672.',
    'Send your product list and the number of pages you have in mind, and you get a fixed quote before any work starts.',
    'When you compare quotes for a catalog design service, check what each one includes. Ours covers the print file, the WhatsApp PDF, the cover and back cover, basic photo cleanup and the editable source files.',
  ],
  factors: [
    { icon: 'FileText', label: 'Number of pages' },
    { icon: 'SquaresFour', label: 'Number of products' },
    { icon: 'Image', label: 'Photo editing needed' },
    { icon: 'Printer', label: 'Print, digital or both' },
    { icon: 'Clock', label: 'Your deadline' },
  ],
}

export const CATALOG_FAQS = {
  t: ['Catalog Design', 'FAQs', ''],
  sub: 'Straight answers to what buyers ask before they start a catalog.',
  items: [
    {
      q: 'What is an online catalog designing service?',
      a: "It is catalog design done fully online. You send your product list, photos and logo on WhatsApp or email, review drafts on your phone and get the final print and PDF files by email or a download link. There's no need to visit the Jaipur studio.",
    },
    {
      q: 'What is the catalog design price per page in India?',
      a: 'Coding Media charges ₹959 per page for catalog design. The total depends on how many pages your catalog needs, which depends on the number of products and how much detail each one has. Send your product list on WhatsApp and you get a fixed quote before any work starts.',
    },
    {
      q: 'How much does an 8-page product catalog design cost?',
      a: 'An 8-page product catalog costs ₹7,672 (8 pages at ₹959). A typical plan is a front cover, an about page, five product pages and a back cover with your contact details. You get the print-ready PDF, a WhatsApp PDF, basic photo cleanup and the editable source files.',
    },
    {
      q: 'How long does it take to design a product catalog?',
      a: 'A short catalog is ready from 1 week. Beyond that, it depends mostly on the number of pages and products, and on how quickly content and feedback come in. A short price list moves faster than a catalog with hundreds of products. The timeline is agreed with you before the work starts.',
    },
    {
      q: 'How do I choose a catalog design company?',
      a: 'Ask to see real catalogs the company has designed, not mockups. The price per page and what you get (print file, WhatsApp PDF, source files) should be in writing before work starts, and you should be able to check drafts on WhatsApp. This site shows six real catalog case studies, and you get a fixed quote before any work begins.',
    },
    {
      q: 'What do I need to send to get started?',
      a: 'Your product list with codes, sizes and prices, your product photos, your logo and any old catalog you have. Excel sheets and rough notes are fine. If something is missing, you are told before the design starts so nothing holds up the work.',
    },
    {
      q: 'Can you design a catalog I can share on WhatsApp?',
      a: 'Yes. You get a light PDF that opens quickly on a phone, with clickable phone, WhatsApp, email and website links. It comes from the same design as the print file, so both versions match. You can also email it or add it to your website.',
    },
    {
      q: 'What file formats will I receive?',
      a: 'You get three things: a print-ready PDF in CMYK with bleed, a light PDF for WhatsApp and email, and the editable source files. If your printer asks for a different setup, share their requirements and the print file is prepared to match.',
    },
    {
      q: 'Do you design B2B and wholesale product catalogs?',
      a: 'Yes. A B2B or wholesale catalog lists each product with its code, pack size and minimum order quantity, so trade buyers can reorder without calling. Dealer rates can sit in the catalog or in a separate price list that you update each season without changing the catalog.',
    },
    {
      q: 'Do you also design digital-only catalogs?',
      a: 'Yes. If your buyers only ever open the catalog on a phone, it can be designed for the screen from the start rather than shrunk from a print file. The digital catalog design page explains the formats and what is included.',
    },
    {
      q: 'Can you design a price list or price guide with the catalog?',
      a: 'Yes. The price list uses the same codes and design as the catalog, laid out as tables by range. Keeping it separate means you can change rates without reprinting the catalog.',
    },
    {
      q: 'Can you redesign my existing catalog?',
      a: 'Yes. Send your current catalog as a PDF, or photos of the printed pages, plus any new products. The range is regrouped, photos are cleaned up and every page is rebuilt in one layout, so old and new products sit together in one clear catalog.',
    },
    {
      q: 'Can I add new products or change prices later?',
      a: 'Yes. Because you keep the editable source files, prices and new products can be updated without starting again. Your own designer can make the changes, or you can send them to Coding Media and get a quote for the update.',
    },
    {
      q: 'Can you edit my product photos for the catalog?',
      a: 'Yes, basic cleanup is included. That covers cropping, straightening and evening out brightness and colour so the pages look consistent. If some photos need more work than that, such as background removal for a large range, you are told before the work starts.',
    },
    {
      q: 'How many revisions are included?',
      a: 'The design is revised until you are happy with it. Most feedback is shared and approved on WhatsApp, with photos or voice notes if that is easier, so changes move quickly and nothing gets lost in email.',
    },
    {
      q: 'Do you also print the catalog?',
      a: 'No, the work covers the design and the print-ready file. The file is set up with bleed and CMYK colours, so you can send it to any printer you already use. If your printer has its own file requirements, share them and the file is set up to match.',
    },
    {
      q: 'Do you design catalogs for businesses outside Jaipur or India?',
      a: 'Yes. Catalogs are designed for businesses across India and abroad, fully online. You send your product list, photos and logo on WhatsApp or email, review drafts online and get the final files by email or a download link. Calls are set for a time that suits your time zone.',
    },
  ],
}

export const CATALOG_RELATED = {
  t: ['Related', 'Services', ''],
  sub: 'Other work businesses often order alongside a catalog.',
  items: [
    { icon: 'Books', title: 'Brochure Design', text: 'Company profiles and product brochures for print and PDF.', to: '/brochure-design-service/' },
    { icon: 'Storefront', title: 'Catalog Website Development', text: 'Your product catalog as a website buyers can search and enquire from.', to: '/catalog-website-development-service/' },
    { icon: 'Package', title: 'Packaging Design', text: 'Boxes, pouches and labels that match your catalog and brand.', to: '/packaging-design-service/' },
    { icon: 'Tag', title: 'Label Design', text: 'Product labels with the right details for shelves and shipping.', to: '/label-design-service/' },
  ],
}

export const CATALOG_CTA = {
  title: 'Start Your Catalog Design Project',
  text: 'Send your product list and a few photos on WhatsApp. Coding Media will look through your range and reply with a clear quote before any work starts.',
  points: [
    { icon: 'Clock', label: 'Reply within a few hours' },
    { icon: 'FilePdf', label: 'Print file and WhatsApp PDF' },
    { icon: 'MapPin', label: 'India and worldwide' },
  ],
}

// Quick answers for AI search (4 Dec 2026), from the same generator as the
// other service pages (src/data/services/answers.js).
export const CATALOG_ANSWERS = quickAnswers(
  {
    name: 'Catalog Design',
    faqName: 'catalog design',
    audience: 'Manufacturers, wholesalers, distributors and exporters',
    types: CATALOG_OFFERS,
    get: CATALOG_DELIVERABLES,
    cost: CATALOG_COST,
    steps: CATALOG_STEPS,
    industries: CATALOG_INDUSTRIES,
    price: { ...CATALOG_PRICE, time: '1 week' },
  },
  'design',
)

export const CATALOG_QUOTE_HREF = `${SITE.whatsappHref}?text=${encodeURIComponent('Hi Coding Media, I have an enquiry about catalog design.')}`

// Connected JSON-LD for the page. Used by the page component and by
// scripts/prerender-head.mjs, which writes it into the static HTML.
export function catalogSchema() {
  const url = `${SITE.url}${CATALOG_SEO.path}`
  const image = `${SITE.url}${CATALOG_SEO.image}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: CATALOG_SEO.title,
        description: CATALOG_SEO.description,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${url}#service` },
        mainEntity: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: { '@id': `${url}#primaryimage` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ImageObject',
        '@id': `${url}#primaryimage`,
        url: image,
        contentUrl: image,
        width: 1200,
        height: 630,
        caption: CATALOG_SEO.imageAlt,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}${ROUTES.services}` },
          { '@type': 'ListItem', position: 3, name: 'Catalog Design', item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: CATALOG_NAME,
        serviceType: 'Catalog design',
        url,
        description: CATALOG_HERO.intro,
        provider: { '@id': `${SITE.url}/#organization` },
        image: { '@id': `${url}#primaryimage` },
        areaServed: [...SITE.areaServed, { '@type': 'Place', name: 'Worldwide' }],
        audience: { '@type': 'BusinessAudience', audienceType: 'Manufacturers, wholesalers, distributors and exporters' },
        availableChannel: {
          '@type': 'ServiceChannel',
          name: 'WhatsApp and phone',
          serviceUrl: SITE.whatsappHref,
          servicePhone: { '@type': 'ContactPoint', telephone: SITE.phone.replace(/\s/g, ''), contactType: 'sales' },
        },
        offers: {
          '@type': 'Offer',
          url,
          priceCurrency: 'INR',
          price: CATALOG_PRICE.from,
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            priceCurrency: 'INR',
            price: CATALOG_PRICE.from,
            minPrice: CATALOG_PRICE.from,
            unitText: 'page',
            description: CATALOG_PRICE.label,
          },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Types of catalog design',
          itemListElement: CATALOG_OFFERS.items.map((o) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.title, description: o.text },
          })),
        },
        subjectOf: CATALOG_CASE_STUDIES.items.map((p) => ({ '@type': 'CreativeWork', name: p.title, url: `${SITE.url}${p.to}` })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: CATALOG_FAQS.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}
