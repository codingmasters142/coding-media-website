// Footer-only keyword pages (owner's buyer-intent keyword plan, 4 Dec 2026).
// They use the shared service page design (ServiceDetailPage.jsx) but stay
// out of the header Services menu (menu: false); the footer links to them.
//
// Written for buyers who are ready to enquire (owner, 5 Dec 2026): what they
// get, price, time, process and proof. No catalog spec tables or inside
// pages; the portfolio shows finished covers and mockups and links to the
// case studies for detail. Every client named is real work already on the
// site (src/data/projects.js, src/data/mockups.js, public/portfolio/).
// Price per page comes from pricing.js (CAT_PAGE).
import { svc } from './shared'
import { MOCKUPS as M } from '../mockups'
import { CATALOG_PACKAGE } from '../catalogDesign'

const cs = (slug) => `/case-studies/${slug}/`
// A real case study, shown as a linked card with a caption.
const study = (slug, src, alt, title, text) => ({ src, alt, width: 1600, height: 1000, to: cs(slug), title, text })
const P = (t, sub, paras, results) => ({ t, sub, paras, results })
const r = (icon, label) => ({ icon, label })

const CATALOGUE_GET = {
  sub: 'Two versions of one design: a file for your printer and a light PDF for WhatsApp, so buyers see the same catalog on paper and on the phone.',
  items: [
    { icon: 'Printer', title: 'Print-ready catalog PDF', text: 'A CMYK file with bleed, set up for the printer you already use.' },
    { icon: 'DeviceMobile', title: 'WhatsApp PDF', text: 'A light copy of the same design that opens quickly on a phone.' },
    { icon: 'ListChecks', title: 'Product and spec tables', text: 'One table layout used on every product page, so buyers can compare models row by row.' },
    { icon: 'Link', title: 'Clickable contact links', text: 'Call, WhatsApp, email and website links on the pages of the PDF.' },
    { icon: 'Image', title: 'Product photo cleanup', text: 'Cropping, straightening and colour correction so the photos look like one set.' },
    { icon: 'FolderOpen', title: 'Editable source files', text: 'Yours to keep, so you can change prices or add models later.' },
  ],
}

const CATALOGUE_FACTORS = [
  { icon: 'FileText', label: 'Number of pages' },
  { icon: 'ListChecks', label: 'Size of the spec tables' },
  { icon: 'Image', label: 'Photo editing needed' },
  { icon: 'Printer', label: 'Print, digital or both' },
  { icon: 'Clock', label: 'Your deadline' },
]

const CATALOGUE_INCLUDES = 'the print file, the WhatsApp PDF, the cover and back cover, basic photo cleanup and the editable source files'

export const LANDING_SERVICES = [
  // 1. Industrial catalog design services for manufacturers
  svc('design', {
    unique: true,
    menu: false,
    id: 'industrial-catalogue-design',
    // Shows our wider catalog design work, so the heading names the main service (owner, 7 Dec 2026).
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    footerLabel: 'Industrial catalog design',
    footerGroup: 'catalog',
    path: '/industrial-catalogue-design-service/',
    name: 'Industrial Catalog Design',
    icon: 'Factory',
    short: 'Catalogs for machinery, fabrication and engineering products.',
    faqName: 'industrial catalog design',
    seo: { title: '', description: '' },
    h1: ['', 'Industrial Catalog Design', 'Services for Manufacturers'],
    intro: 'We design industrial product catalogs for manufacturers: one clear page per machine or product group, spec tables buyers can compare, and a print file plus WhatsApp PDF.',
    points: ['Spec tables with models side by side', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Gear', label: 'Machine pages' },
      { icon: 'ListChecks', label: 'Spec tables' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/industrial-catalogue-design.jpg',
    ogAlt: 'AS Technology jewellery machinery catalog designed by Coding Media: cover between two machine pages',
    about: {
      t: ['What Is', 'Industrial Catalog Design', '?'],
      paras: [
        'Industrial catalog design is the layout of machines, parts or fabricated products into a printed book or PDF that purchase teams and engineers can use to shortlist a product. Each item gets photos, a short feature list and a table of capacities, power, dimensions and weight.',
        'Manufacturers need one when buyers keep asking for the same data sheets, or when a sales team visits plants with a mix of old leaflets. A planned catalog puts the whole range in one order, so a buyer can turn to the right machine and check the numbers before calling.',
        'Coding Media has designed catalogs for a jewellery machinery supplier, a steel fabrication company and a facade panel maker. The work runs fully online, so a factory anywhere in India gets the same process.',
      ],
    },
    glanceWhat: 'Design of product catalogs for machinery, fabrication, engineering and building material manufacturers',
    audience: 'Manufacturers, machinery suppliers, fabricators and industrial exporters',
    portfolioSub: 'Industrial catalogs and brochures we designed for manufacturers and suppliers. Open a case study to see the brief and the finished pages.',
    portfolio: [
      study('jewellery-machinery-catalogue-design', '/projects/as-technology/cover.webp', 'AS Technology jewellery machinery catalog design: cover between two machine pages', 'AS Technology', 'Jewellery 3D printers and casting machines'),
      study('steel-fabrication-catalogue-design', '/projects/aditya-enterprises/cover.webp', 'Aditya Enterprises steel fabrication catalog design: cover between storage and material handling pages', 'Aditya Enterprises', 'Steel fabrication and material handling'),
      study('facade-panel-catalogue-design', '/projects/adarsh-udyog/cover.webp', 'Adarsh Udyog facade panel catalog design: cover between two facade pattern pages', 'Adarsh Udyog', 'Facade panels and building materials'),
      study('pharma-packaging-brochure-design', '/projects/helium-foils/cover.webp', 'Helium Foils packaging product brochure design: cover between two product pages', 'Helium Foils', 'Pharma packaging materials'),
      { ...M.microtek, title: 'Microtek Transformers', text: 'Power transformer brochure' },
      { ...M.roadrock, title: 'Roadrock', text: 'Heavy equipment rental brochure' },
    ],
    types: {
      t: ['Types of Industrial', 'Catalogs', 'We Design'],
      sub: 'Pick the format your buyers use. Many manufacturers order a full catalog and short product leaflets together.',
      items: [
        { icon: 'Gear', title: 'Machinery catalog', text: 'One page per machine with photos, features and a spec table, with models side by side where sizes differ.' },
        { icon: 'Factory', title: 'Fabrication and engineering catalog', text: 'Products grouped by segment, such as storage, racks and material handling, with a photo grid for each.' },
        { icon: 'Buildings', title: 'Building material catalog', text: 'Panels, tiles and finishes shown by pattern or style, with a material specification page.' },
        { icon: 'Wrench', title: 'Spare parts and components', text: 'Part numbers, sizes and fitment in tables that dealers and maintenance teams can search quickly.' },
        { icon: 'Airplane', title: 'Export catalog', text: 'English catalogs for overseas buyers and trade fairs, with company profile and certifications up front.' },
        { icon: 'FileText', title: 'Product data sheets', text: 'Single-page sheets in the catalog style, so sales can send one machine on WhatsApp.' },
      ],
    },
    industriesSub: 'Manufacturing sectors where a technical catalog does most of the early selling.',
    industries: {
      items: [
        { icon: 'Gear', label: 'Industrial machinery', text: 'Machines with capacity, power and dimension tables, like the AS Technology catalog.' },
        { icon: 'Factory', label: 'Steel fabrication', text: 'Storage, racks, trolleys and pallets in photo grids, like the Aditya Enterprises catalog.' },
        { icon: 'Buildings', label: 'Building materials', text: 'Facade panels and finishes by style and material, like the Adarsh Udyog catalog.' },
        { icon: 'Lightning', label: 'Electrical equipment', text: 'Transformers, panels and lighting with ratings and sizes in tables.' },
        { icon: 'Package', label: 'Packaging materials', text: 'Foils, films and tubes with spec tables, like the Helium Foils brochure.' },
        { icon: 'Truck', label: 'Heavy equipment', text: 'Machines for hire or sale, with capacities and applications.' },
        { icon: 'Wrench', label: 'Tools and hardware', text: 'Part codes, sizes and pack quantities for dealers.' },
        { icon: 'Drop', label: 'Chemicals and plastics', text: 'Grades, applications and pack sizes for purchase teams.' },
      ],
    },
    get: CATALOGUE_GET,
    problem: P(['Are Buyers Asking You', 'for the Same Specs', 'Again?'], 'When specs live in separate data sheets and emails, sales teams spend their day resending them.', [
      'Many manufacturers keep specifications in Excel sheets, old leaflets and email attachments. Each salesperson sends a different version, and some numbers are out of date.',
      'Buyers then compare you with a supplier whose catalog shows every model in one table. Your machine may suit them better, but they cannot see that without a call.',
      'A planned industrial catalog puts every product in the same page layout with the same table columns, so the numbers are easy to compare and there is one current version to send.',
    ], [r('ListChecks', 'Models compared in one table'), r('FileText', 'One page per machine or group'), r('DeviceMobile', 'A PDF sales can send on WhatsApp'), r('ArrowsClockwise', 'One file to update when specs change')]),
    costT: ['Industrial Catalog Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of pages. A catalog with one page per machine costs more than a short range overview, because each page has its own table and photos.',
    costIncludes: CATALOGUE_INCLUDES,
    factors: CATALOGUE_FACTORS,
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'How much does industrial catalog design cost?', a: 'The total depends on the number of machines or product groups. An 8-page catalog is the usual starting size: cover, company page, five product pages and a back cover. You get a fixed quote on WhatsApp before work starts.' },
      { q: 'Can you put several models of one machine in one table?', a: 'Yes. Models sit in columns of the same spec table, as in the AS Technology catalog, where the KTE6, KTE12 and KTE16 burnout furnaces are compared on flask capacity, power supply, size and weight.' },
      { q: 'We only have Excel sheets and phone photos. Is that enough?', a: 'Yes. Send the sheets, photos and any old brochure. The data is arranged into tables, photos are cleaned up, and you are told before design starts if any picture is too small to print well.' },
      { q: 'Do you design catalogs for export buyers?', a: 'Yes. Export catalogs are written in clear English, with your company profile, certifications and contact details at the front. Helium Foils, for example, shows its export markets on a map page.' },
    ],
    related: ['catalog-design', 'brochure-design', 'catalog-website'],
  }),

  // 2. Electrical product catalog design services
  svc('design', {
    unique: true,
    menu: false,
    id: 'electrical-catalogue-design',
    // Shows our wider catalog design work, so the heading names the main service (owner, 7 Dec 2026).
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    footerLabel: 'Electrical catalog design',
    footerGroup: 'catalog',
    path: '/electrical-product-catalogue-design-service/',
    name: 'Electrical Product Catalog Design',
    icon: 'Lightning',
    short: 'Catalogs for lighting, cables, switchgear and electrical products.',
    faqName: 'electrical product catalog design',
    seo: { title: '', description: '' },
    h1: ['', 'Electrical Product Catalog', 'Design Services'],
    intro: 'We design electrical product catalogs that help contractors and dealers choose your product and call you, in print and as a WhatsApp PDF.',
    points: ['Delivery from 1 week', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Lightbulb', label: 'Lighting and electricals' },
      { icon: 'ListChecks', label: 'Product tables' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/electrical-catalogue-design.jpg',
    ogAlt: 'AG Light LED lighting catalog designed by Coding Media: printed catalog covers',
    about: {
      t: ['What Is', 'Electrical Product Catalog Design', '?'],
      paras: [
        'Electrical product catalog design lays out lights, cables, switches, panels or transformers with the numbers a buyer checks first: size, wattage, voltage, current rating, colour temperature and finish. The tables matter as much as the photos.',
        'Contractors, electricians and dealers often choose between ten similar models. If every product page uses the same table columns, they can compare a 600 mm light with a 900 mm one in seconds, on paper or on a phone.',
        'Our electrical work includes a catalog for AG Light, an LED lighting maker, a brochure for Microtek Transformers and a CCTV and LED TV catalog for TSS Vision. Everything runs online, so makers anywhere in India can work with us.',
      ],
    },
    glanceWhat: 'Design of product catalogs for lighting, cable, switchgear, transformer and electrical accessory makers',
    audience: 'Electrical manufacturers, lighting brands, distributors and dealers',
    portfolioSub: 'Electrical and electronics catalogs and brochures we designed for real clients. Open the case study to see the brief and the result.',
    caseStudy: { to: cs('led-lighting-catalogue-design'), label: 'Read the AG Light catalog case study' },
    portfolio: [
      { ...M.agLight, to: cs('led-lighting-catalogue-design'), title: 'AG Light', text: 'LED lighting catalog' },
      { ...M.microtek, title: 'Microtek Transformers', text: 'Power transformer brochure' },
      { ...M.tssVision, title: 'TSS Vision', text: 'CCTV, networking and LED TV catalog' },
    ],
    types: {
      t: ['Types of Electrical', 'Catalogs', 'We Design'],
      sub: 'Catalogs for the way electrical products are sold: through dealers, contractors and project buyers.',
      items: [
        { icon: 'Lightbulb', title: 'Lighting catalog', text: 'Light series with room photos, then size, wattage, CCT and finish tables for each fixture.' },
        { icon: 'Lightning', title: 'Switchgear and wiring devices', text: 'Switches, MCBs and accessories by range and rating, with codes and pack quantities for dealers.' },
        { icon: 'Plug', title: 'Cables and wires', text: 'Cable types with core, size, current rating and colour in tables that electricians can read.' },
        { icon: 'Gear', title: 'Transformers and panels', text: 'Equipment pages with ratings, dimensions and applications for project and utility buyers.' },
        { icon: 'Receipt', title: 'Dealer price list', text: 'A short list of codes and rates that is easy to update each season.' },
        { icon: 'ArrowsClockwise', title: 'Catalog redesign', text: 'Old electrical catalogs rebuilt with one table layout, so new and old models fit together.' },
      ],
    },
    industriesSub: 'Electrical products we design catalogs for.',
    industries: {
      items: [
        { icon: 'Lightbulb', label: 'LED and commercial lighting', text: 'Light series for contractors and architects, like AG Light.' },
        { icon: 'Lightning', label: 'Transformers', text: 'Ratings, cooling and applications, like the Microtek Transformers brochure.' },
        { icon: 'Plug', label: 'Cables and wires', text: 'Sizes, cores and current ratings by cable type.' },
        { icon: 'Power', label: 'Switchgear and MCBs', text: 'Ranges, ratings and codes for dealers.' },
        { icon: 'Fan', label: 'Fans and appliances', text: 'Models, sweep sizes, colours and features.' },
        { icon: 'SolarPanel', label: 'Solar products', text: 'Panels, inverters and kits with output and size tables.' },
        { icon: 'Television', label: 'Electronics and CCTV', text: 'Models and key specifications for installers.' },
        { icon: 'BatteryFull', label: 'Batteries and inverters', text: 'Capacity, backup and warranty by model.' },
      ],
    },
    get: CATALOGUE_GET,
    problem: P(['Can Buyers Find the', 'Right Rating', 'Fast?'], 'Electrical buyers choose on numbers. When the numbers are hard to find, they ask a competitor.', [
      'Many electrical catalogs grow model by model. One page lists wattage first, the next lists size first, and some ratings sit in a separate price list.',
      'A contractor working on a quote does not have time for that. They message you to ask, or they pick a brand whose catalog answers the question on the page.',
      'A planned catalog gives every product the same table, in the same place, with the same units. Contractors find the rating they need and your sales team answers fewer basic questions.',
    ], [r('ListChecks', 'Same table columns on every page'), r('MagnifyingGlass', 'Ratings and sizes easy to find'), r('DeviceMobile', 'A PDF that opens fast on site'), r('ArrowsClockwise', 'Easy to add new models')]),
    costT: ['Electrical Catalog Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of pages. A full range catalog has more pages than a short dealer list, so it costs more.',
    costIncludes: CATALOGUE_INCLUDES,
    factors: CATALOGUE_FACTORS,
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'How much does electrical product catalog design cost?', a: 'The total depends on how many products and tables you have. An 8-page catalog (cover, company page, five product pages and a back cover) is a common first size. You get a fixed quote before work starts.' },
      { q: 'How long does an electrical catalog take?', a: 'A short catalog is ready from 1 week. A full range with many products takes longer, and the date depends on how quickly your product list, photos and feedback come in. We agree the date with you before work starts.' },
      { q: 'What do I need to send to get a quote?', a: 'Your product list or price list (Excel is fine), a rough page count, your logo and any old catalog. Send them on WhatsApp and you get a quote with the price and delivery date.' },
      { q: 'Can you add wattage, size and rating tables for each product?', a: 'Yes. Every product gets the same table layout with the ratings your buyers check, so a contractor can compare models quickly on paper or on a phone.' },
    ],
    related: ['catalog-design', 'catalog-website', 'label-design'],
  }),

  // 3. Mattress catalog design services
  svc('design', {
    unique: true,
    menu: false,
    id: 'mattress-catalogue-design',
    // Shows our wider catalog design work, so the heading names the main service (owner, 7 Dec 2026).
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    footerLabel: 'Mattress catalog design',
    footerGroup: 'catalog',
    path: '/mattress-catalogue-design-service/',
    name: 'Mattress Catalog Design',
    icon: 'Bed',
    short: 'Catalogs for mattress and bedding brands, with size charts.',
    faqName: 'mattress catalog design',
    seo: { title: '', description: '' },
    h1: ['', 'Mattress Catalog', 'Design Services'],
    intro: 'We design mattress catalogs that help dealers and buyers pick the right model and order, in print and as a WhatsApp PDF.',
    points: ['Delivery from 1 week', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Bed', label: 'Model pages' },
      { icon: 'Ruler', label: 'Size charts' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/furniture-catalog-design.jpg',
    ogAlt: 'Nakhtal Furniture The Living Collection catalog designed by Coding Media',
    about: {
      t: ['What Is', 'Mattress Catalog Design', '?'],
      paras: [
        'Mattress catalog design lays out each mattress model with a bedroom photo, a cutaway of its layers, its comfort level and the sizes and thicknesses it comes in. Dealers keep it at the counter and send the PDF to customers who ask on WhatsApp.',
        'Most buyers compare two or three models before they decide. A comparison page that lines up thickness, feel, core and warranty helps a dealer close the sale without calling the factory.',
        'Coding Media has designed brochure and catalog pages for Soft Comfort, a mattress brand whose website we also built, and catalogs for furniture and home textile makers such as Nakhtal and Tri6.',
      ],
    },
    glanceWhat: 'Design of mattress and bedding catalogs with model pages, size charts and comparison tables',
    audience: 'Mattress manufacturers, bedding brands, furniture showrooms and dealers',
    portfolioSub: 'Mattress, furniture and home textile catalogs we designed. Soft Comfort is a mattress brand we work with; its website is live too.',
    portfolio: [
      { ...M.nakhtalLiving, title: 'Nakhtal Furniture', text: 'The Living Collection catalog' },
      { ...M.nakhtalHomeOffice, title: 'Nakhtal Furniture', text: 'Home and Office Collection' },
      study('bath-rug-catalogue-design', '/projects/tri6/cover.webp', 'Tri6 bath rug catalog design: landscape cover between two product pages', 'Tri6', 'Bath rug and home textile catalog'),
      { src: '/projects/websites/softcomfort.webp', alt: 'Soft Comfort Mattress website designed by Coding Media', width: 800, height: 500, href: 'https://softcomfort.in/', name: 'Soft Comfort Mattress', domain: 'softcomfort.in' },
    ],
    types: {
      t: ['Types of Mattress', 'Catalogs', 'We Design'],
      sub: 'Formats for dealers, showrooms and online enquiries.',
      items: [
        { icon: 'Bed', title: 'Full mattress range catalog', text: 'Every model with its photo, layers, feel, thickness options and size chart.' },
        { icon: 'Table', title: 'Model comparison sheet', text: 'One page that compares your models on thickness, feel, core, fabric and warranty.' },
        { icon: 'Ruler', title: 'Size and price list', text: 'Sizes and rates in one table for dealers, easy to update each season.' },
        { icon: 'Storefront', title: 'Dealer and showroom brochure', text: 'A short brochure for the counter that points buyers to the right model.' },
        { icon: 'Armchair', title: 'Bedding and furniture catalog', text: 'Pillows, protectors, beds and sofas in the same design as your mattresses.' },
        { icon: 'FilePdf', title: 'WhatsApp PDF catalog', text: 'A light PDF that dealers can forward to customers in one tap.' },
      ],
    },
    industriesSub: 'Businesses that sell mattresses and sleep products.',
    industries: {
      items: [
        { icon: 'Factory', label: 'Mattress manufacturers', text: 'Full range catalogs for dealers and distributors.' },
        { icon: 'Storefront', label: 'Furniture showrooms', text: 'Mattress and bed ranges with sizes and prices.' },
        { icon: 'Bed', label: 'Bedding and home textiles', text: 'Pillows, sheets and protectors by size, like the Tri6 home textile catalog.' },
        { icon: 'Armchair', label: 'Furniture makers', text: 'Beds and bedroom sets with finishes, like the Nakhtal catalogs.' },
        { icon: 'Buildings', label: 'Hotel and hospital suppliers', text: 'Bulk mattress ranges with specifications for project buyers.' },
        { icon: 'ShoppingCart', label: 'Online mattress brands', text: 'PDF catalogs and comparison pages that match your website.' },
      ],
    },
    get: { ...CATALOGUE_GET, items: CATALOGUE_GET.items.map((g) => (g.title === 'Product and spec tables' ? { ...g, title: 'Size charts and comparison tables', text: 'A size chart and a model comparison table, laid out the same way on every page.' } : g)) },
    problem: P(['Do Customers Ask', 'Which Mattress Is Which', '?'], 'When models look alike on paper, dealers end up explaining the whole range on every call.', [
      'Mattress ranges often have several models with similar names and photos. The difference sits in the layers, thickness and feel, which many catalogs mention only in small text.',
      'Customers then ask the dealer, the dealer calls the factory, and the sale slows down. Some customers pick on price alone because they cannot see what the extra money buys.',
      'A catalog with a model comparison page and a clear size chart shows the difference at a glance, so dealers can guide the buyer to the right model.',
    ], [r('Table', 'Models compared on one page'), r('Ruler', 'Sizes in one clear chart'), r('Stack', 'Layers shown, not just named'), r('DeviceMobile', 'A PDF dealers can forward')]),
    costT: ['Mattress Catalog Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of models and pages. A short dealer brochure with a comparison page costs less than a full range catalog with bedding and furniture.',
    costIncludes: CATALOGUE_INCLUDES,
    factors: [
      { icon: 'FileText', label: 'Number of pages' },
      { icon: 'Bed', label: 'Number of models' },
      { icon: 'Image', label: 'Photo editing needed' },
      { icon: 'Printer', label: 'Print, digital or both' },
      { icon: 'Clock', label: 'Your deadline' },
    ],
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'How much does mattress catalog design cost?', a: 'The total depends on how many models and pages you need. An 8-page catalog covers a cover, a brand page, five model or comparison pages and a back cover. You get a fixed quote before work starts.' },
      { q: 'Have you designed mattress catalogs before?', a: 'Yes. We designed brochure and catalog pages for Soft Comfort, a mattress brand whose website we also built, shown in the portfolio above. We do not have a mattress case study page yet; furniture and home textile catalogs for Nakhtal and Tri6 are on the site.' },
      { q: 'Can you show the layers inside each mattress?', a: 'Yes. Send a cutaway photo or a list of layers with their thickness, and each model page gets a layer diagram, so buyers can see what is inside the mattress.' },
      { q: 'How long does a mattress catalog take?', a: 'A short catalog is ready from 1 week. A full range with bedding and furniture takes longer. Send your model list and photos on WhatsApp and you get a quote with the price and delivery date.' },
    ],
    related: ['catalog-design', 'furniture-website', 'packaging-design'],
  }),

  // 4. Company profile design services in Jaipur
  svc('design', {
    unique: true,
    menu: false,
    id: 'company-profile-design',
    // Shows our wider brochure design work, so the heading names the main service (owner, 7 Dec 2026).
    portfolioT: ['Brochure Design', 'Portfolio', ''],
    footerLabel: 'Company profile design',
    footerGroup: 'brochure',
    path: '/company-profile-design-service/',
    name: 'Company Profile Design',
    icon: 'Buildings',
    short: 'Company profiles for print and PDF, written and designed for buyers.',
    seo: { title: '', description: '' },
    h1: ['', 'Company Profile Design', 'Services in India'],
    intro: 'Coding Media designs company profiles for manufacturers, exporters and service firms across India: who you are, what you make, your proof and how to reach you, in print and PDF.',
    points: ['Help with the text and page plan', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Buildings', label: 'Company profile' },
      { icon: 'SealCheck', label: 'Certifications' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/company-profile-design.jpg',
    ogAlt: 'Intellibyte company profile designed by Coding Media: printed covers',
    about: {
      t: ['What Is', 'Company Profile Design', '?'],
      paras: [
        'A company profile is a short document that introduces your business to buyers, partners and tender committees: your story, what you make or do, your facilities, certifications, clients and contact details. Company profile design turns that content into clear pages for print and PDF.',
        'Businesses usually need one before a trade fair, a tender, a dealer meeting or an export enquiry, when a website link is not enough and the buyer wants a document to share inside their company.',
        'We plan the pages with you, tidy the text and design the profile in your brand style. Clients across India work with us over WhatsApp, email and calls.',
      ],
    },
    glanceWhat: 'Design of company profiles and corporate profiles for print and PDF',
    audience: 'Manufacturers, exporters, service companies, startups and contractors',
    portfolioSub: 'Company profiles and company brochures we designed for real clients.',
    portfolio: [
      { ...M.intellibyte, title: 'Intellibyte Digital Systems', text: 'Company profile for an AI public safety platform' },
      { ...M.heliumFoils, title: 'Helium Foils', text: 'Brochure with a company profile section' },
      { ...M.robotek, title: 'Robotek Science', text: 'Brochure for STEM and robotics programs' },
      { ...M.microtek, title: 'Microtek Transformers', text: 'Company and product brochure' },
      { ...M.seizo, title: 'Seizo Technology Solutions', text: 'Company profile for a precision sheet metal maker' },
      { ...M.roadrock, title: 'Roadrock', text: 'Company brochure for heavy equipment rental' },
    ],
    types: {
      t: ['Types of Company Profiles', 'We Design', ''],
      sub: 'Profiles sized for how you will use them.',
      items: [
        { icon: 'Factory', title: 'Manufacturing company profile', text: 'Plant, machines, capacity, product range and quality certifications.' },
        { icon: 'Airplane', title: 'Export company profile', text: 'Clear English pages for importers, with markets, certifications and shipping details.' },
        { icon: 'Handshake', title: 'Service company profile', text: 'Services, process, team and client list for IT, consulting and agencies.' },
        { icon: 'ClipboardText', title: 'Tender and corporate profile', text: 'Registrations, past projects, equipment and team, in the order tender teams check.' },
        { icon: 'FilePdf', title: 'PDF profile for WhatsApp', text: 'A light PDF that opens fast on a phone and is easy to email.' },
        { icon: 'ArrowsClockwise', title: 'Profile redesign', text: 'An old profile updated with new numbers, photos and a cleaner layout.' },
      ],
    },
    industriesSub: 'Businesses across India that use a company profile to win work.',
    industries: {
      items: [
        { icon: 'Factory', label: 'Manufacturers', text: 'Facilities, capacity and product range, like Aditya Enterprises.' },
        { icon: 'Pill', label: 'Pharma and packaging', text: 'Certifications and product lines, like Helium Foils.' },
        { icon: 'Airplane', label: 'Exporters', text: 'Markets, certifications and contact details for overseas buyers.' },
        { icon: 'Cpu', label: 'IT and technology', text: 'Platform, services and use cases, like Intellibyte.' },
        { icon: 'GraduationCap', label: 'Education and training', text: 'Programs and outcomes, like Robotek Science.' },
        { icon: 'Truck', label: 'Contractors and equipment', text: 'Fleet, projects and services, like Roadrock.' },
        { icon: 'Diamond', label: 'Jewellery and handicrafts', text: 'Story, craft and collections for buyers and fairs.' },
        { icon: 'Buildings', label: 'Real estate and construction', text: 'Completed projects, team and approvals.' },
      ],
    },
    get: {
      sub: 'Every profile comes as a print file and a phone-friendly PDF with the same design.',
      items: [
        { icon: 'ListChecks', title: 'Page plan', text: 'A page-by-page outline agreed with you before design starts.' },
        { icon: 'PencilSimple', title: 'Help with the text', text: 'Your notes shaped into short, clear text for each page.' },
        { icon: 'Printer', title: 'Print-ready profile PDF', text: 'A CMYK file with bleed for any printer.' },
        { icon: 'DeviceMobile', title: 'WhatsApp PDF', text: 'A light PDF with clickable phone, email and website links.' },
        { icon: 'Image', title: 'Photo editing', text: 'Factory, team and product photos cropped and colour corrected.' },
        { icon: 'FolderOpen', title: 'Editable source files', text: 'Yours to keep, so you can update figures later.' },
      ],
    },
    problem: P(['Does Your Profile', 'Show Why Buyers Should Trust You', '?'], 'A company profile is often the first document a buyer forwards to their boss. It has to make your case without you in the room.', [
      'Many company profiles are a few pages of long paragraphs about vision and values, with the useful facts buried: capacity, certifications, clients and how to order.',
      'A purchase manager or tender committee reads it in a minute or two. If the facts are hard to find, your business looks smaller than it is and the profile gets set aside.',
      'A planned profile puts the proof up front: what you make, key figures, certifications and clients, then the contact page. It reads quickly on paper and on a phone.',
    ], [r('SealCheck', 'Certifications and figures up front'), r('FileText', 'One clear job for each page'), r('FilePdf', 'Print and WhatsApp PDF versions'), r('Clock', 'Your business explained in a minute')]),
    costT: ['How Much Does', 'Company Profile Design', 'Cost?'],
    costLead: 'The cost of a company profile depends mostly on the number of pages and how much help you need with the text. A 4-page profile with ready content costs less than a 16-page corporate profile written from notes.',
    costIncludes: 'the page plan, help with the text, the print file, the WhatsApp PDF and the editable source files',
    factors: [
      { icon: 'FileText', label: 'Number of pages' },
      { icon: 'PencilSimple', label: 'Writing help needed' },
      { icon: 'Image', label: 'Photo editing needed' },
      { icon: 'Printer', label: 'Print, digital or both' },
      { icon: 'Clock', label: 'Your deadline' },
    ],
    faq: [
      { q: 'How much does company profile design cost?', a: 'It is quoted per project, based on the number of pages, how much text we write and the photos that need editing. Send your old profile or notes on WhatsApp and you get a fixed quote before work starts.' },
      { q: 'How many pages should a company profile have?', a: 'Most businesses need 4 to 12 pages: cover, about, products or services, facilities, certifications and clients, and contact. Tender and export profiles are often longer. We suggest a page plan after seeing your content.' },
      { q: 'What is the difference between a company profile and a brochure?', a: 'A company profile presents the whole business: who you are, what you do, your facilities and proof. A brochure usually covers one product line, service or offer. Many businesses use both.' },
      { q: 'Can you write the text for my company profile?', a: 'Yes. Send notes, your website or an old profile, and we shape them into short, clear text for each page. You approve the wording before the design is final.' },
    ],
    related: ['brochure-design', 'catalog-design', 'logo-design'],
  }),

  // Keyword pages (owner, 17 Dec 2026): digital, interactive and WhatsApp
  // catalogs. Only what the site already shows as a deliverable is promised:
  // an interactive PDF with links. Flipbook hosting stays on the client's own
  // account; the page says so.
  svc('design', {
    unique: true,
    menu: false,
    id: 'digital-catalog-design',
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    footerLabel: 'Digital catalog design',
    footerGroup: 'catalog',
    path: '/digital-catalog-design-service/',
    name: 'Digital Catalog Design',
    icon: 'DeviceMobile',
    short: 'Interactive PDF e-catalogs for WhatsApp, phones and flipbook viewers.',
    faqName: 'digital catalog design',
    seo: { title: '', description: '' },
    h1: ['', 'Digital Catalog and E-Catalog', 'Design Services'],
    intro: 'We design digital product catalogs: interactive PDF e-catalogs with clickable contents and WhatsApp links, easy to read on a phone and share in one tap.',
    points: ['Delivery from 1 week', 'Interactive PDF with clickable links'],
    badges: [
      { icon: 'DeviceMobile', label: 'Made for phones' },
      { icon: 'Link', label: 'Clickable links' },
      { icon: 'WhatsappLogo', label: 'Ready for WhatsApp' },
    ],
    ogImage: '/brand/og/lighting-catalog-design.jpg',
    ogAlt: 'AG Light LED lighting catalog designed by Coding Media: printed cover next to the Hanging Light Series spread',
    about: {
      t: ['What Is', 'Digital Catalog Design', '?'],
      paras: [
        'Digital catalog design is the layout of your product range as a file people read on a screen, usually an interactive PDF. It has a contents page that jumps to each section, product pages sized to read on a phone, and buttons that call you, open WhatsApp or go to your website.',
        'Most B2B buyers in India now see a catalog first on WhatsApp, not on paper. A digital catalog opens quickly there, stays readable without zooming and makes it easy to reply. The same file can be emailed, linked from your website or uploaded to a flipbook service for a page-turning view.',
        'Coding Media designs catalogs for manufacturers, wholesalers and exporters, and every catalog can be delivered as a digital file. Print is optional.',
      ],
    },
    glanceWhat: 'Design of digital product catalogs: interactive PDF e-catalogs for WhatsApp, email, websites and flipbook viewers',
    audience: 'Manufacturers, wholesalers, distributors and exporters who share catalogs online',
    portfolioSub: 'Real catalogs we designed for manufacturers. A digital catalog uses the same layout work, set up for screens.',
    portfolio: [
      { ...M.agLight, title: 'AG Light', text: 'LED lighting catalog' },
      { ...M.asTechnology, title: 'AS Technology', text: 'Jewellery machinery catalog' },
      { ...M.breathable, title: 'Maral Overseas', text: 'Fabric catalog for Breathable' },
      { ...M.tssVision, title: 'TSS Vision', text: 'CCTV, networking and LED TV catalog' },
      { ...M.seizo, title: 'Seizo Technology Solutions', text: 'Company profile and capability catalog' },
      { ...M.nakhtalLiving, title: 'Nakhtal Furniture', text: 'The Living Collection catalog' },
    ],
    types: {
      t: ['Types of Digital', 'Catalogs', 'We Design'],
      sub: 'Pick how your buyers will open it. One design can cover several of these.',
      items: [
        { icon: 'FilePdf', title: 'Interactive PDF e-catalog', text: 'A PDF with a clickable contents page, section links and buttons to call, WhatsApp or visit your website.' },
        { icon: 'WhatsappLogo', title: 'WhatsApp product catalog', text: 'A light PDF made for forwarding on WhatsApp, with your number on every page.' },
        { icon: 'BookOpen', title: 'Flipbook-ready catalog', text: 'A PDF laid out in spreads so it reads well in a flipbook viewer. You upload it to the flipbook service you choose.' },
        { icon: 'ShoppingCart', title: 'Digital wholesale catalog', text: 'Codes, pack sizes and minimum order quantities for trade buyers, with the dealer price list as a separate file.' },
        { icon: 'Presentation', title: 'Interactive product presentation', text: 'A landscape deck with a clickable product index, for sales calls, screen sharing and trade fair screens.' },
        { icon: 'Globe', title: 'Online catalog for your website', text: 'A PDF to download from your site, or a full catalog website buyers can search, built as a separate service.' },
      ],
    },
    industriesSub: 'Businesses whose buyers ask for "the catalog" on WhatsApp before they order.',
    industries: {
      items: [
        { icon: 'Factory', label: 'Manufacturers', text: 'Full ranges with codes and specifications that dealers can forward.' },
        { icon: 'Storefront', label: 'Wholesalers and distributors', text: 'Range catalogs with pack sizes and order quantities.' },
        { icon: 'Lightbulb', label: 'Lighting and electrical', text: 'Series pages with wattage and size tables, like the AG Light catalog.' },
        { icon: 'Armchair', label: 'Furniture and home décor', text: 'Collections with finishes and sizes, like the Nakhtal catalogs.' },
        { icon: 'TShirt', label: 'Textiles and garments', text: 'Fabric and garment ranges by quality and colour, like the Breathable catalog.' },
        { icon: 'Airplane', label: 'Exporters', text: 'English e-catalogs to email importers before and after trade fairs.' },
      ],
    },
    get: {
      sub: 'Everything is built for the screen first. A print file can be added from the same design.',
      items: [
        { icon: 'FilePdf', title: 'Interactive e-catalog PDF', text: 'Pages sized for phones and laptops, light enough to forward.' },
        { icon: 'List', title: 'Clickable contents page', text: 'Each range name jumps to its section, and each section links back.' },
        { icon: 'WhatsappLogo', title: 'Contact buttons on every page', text: 'Call, WhatsApp, email and website, one tap away.' },
        { icon: 'BookOpen', title: 'Spreads for flipbook viewers', text: 'A two-page layout that turns cleanly in a flipbook.' },
        { icon: 'Printer', title: 'Optional print version', text: 'The same design exported for your printer, if you need paper copies.' },
        { icon: 'FolderOpen', title: 'Editable source files', text: 'Yours to keep for new models and price changes.' },
      ],
    },
    problem: P(['Is Your Catalog Hard to Read', 'on a Phone', '?'], 'A print catalog sent as a PDF often arrives too heavy to open and too small to read.', [
      'Many businesses send their print file on WhatsApp. It is large, slow to download, and the product details are tiny on a phone, so buyers zoom, give up or ask for prices one by one.',
      'There is also no quick way to reply. The buyer has to find your number, save it and type a message, and some never do.',
      'A digital catalog is designed for the screen: readable text, a contents page that jumps to each range and buttons that open WhatsApp or a call from any page.',
    ], [r('DeviceMobile', 'Readable without zooming'), r('Link', 'Contents that jump to each range'), r('WhatsappLogo', 'Reply in one tap'), r('FilePdf', 'A file light enough to forward')]),
    costT: ['Digital Catalog Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of pages. A short range e-catalog costs less than a full catalog with many product pages and links.',
    costIncludes: 'the interactive PDF, a print version if you need one, the contents links and contact buttons, basic photo cleanup and the editable source files',
    factors: [
      { icon: 'FileText', label: 'Number of pages' },
      { icon: 'Link', label: 'Links and buttons needed' },
      { icon: 'Image', label: 'Photo editing needed' },
      { icon: 'Printer', label: 'Digital only or print too' },
      { icon: 'Clock', label: 'Your deadline' },
    ],
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'What is the difference between a digital catalog and a print catalog?', a: 'A print catalog is set up for paper: high resolution, bleed and CMYK colour. A digital catalog is set up for screens: lighter, readable on a phone, with clickable contents and contact buttons. One design can be delivered in both versions.' },
      { q: 'Can you make a flipbook catalog?', a: 'The catalog is delivered as a PDF laid out in spreads, which reads well in flipbook viewers. You upload it to the flipbook service you choose, on your own account, so the link stays yours. Hosting and any subscription are not part of the design price.' },
      { q: 'Will the PDF be small enough to send on WhatsApp?', a: 'The digital version is made light for sharing. The exact size depends on the number of pages and photos; very large ranges can be split into one PDF per range.' },
      { q: 'Can the e-catalog go on our website?', a: 'Yes. The PDF can sit behind a download button on any page of your site. If buyers need to search products and send enquiries online, a catalog website is the better fit; it is a separate service, linked below.' },
    ],
    related: ['catalog-design', 'catalog-website', 'whatsapp-ai-agent'],
  }),

  // Luxury catalogs and lookbooks. No jewellery or fashion lookbook in the
  // portfolio yet; the page says so and shows the closest real work.
  svc('design', {
    unique: true,
    menu: false,
    id: 'luxury-catalog-lookbook-design',
    portfolioT: ['Catalog Design', 'Portfolio', ''],
    footerLabel: 'Luxury catalog and lookbook design',
    footerGroup: 'catalog',
    path: '/luxury-catalog-lookbook-design-service/',
    name: 'Luxury Catalog and Lookbook Design',
    icon: 'Diamond',
    short: 'Editorial catalogs and lookbooks for premium brands.',
    faqName: 'luxury catalog and lookbook design',
    seo: { title: '', description: '' },
    h1: ['', 'Luxury Catalog and Lookbook', 'Design Services'],
    intro: 'We design luxury catalogs and lookbooks for premium brands: photo-led, editorial pages with room to breathe, as a print-ready file and a PDF to share.',
    points: ['Delivery from 1 week', 'Print-ready file and shareable PDF'],
    badges: [
      { icon: 'Diamond', label: 'Editorial layouts' },
      { icon: 'Image', label: 'Photo-led pages' },
      { icon: 'Printer', label: 'Print-ready' },
    ],
    ogImage: '/brand/og/furniture-catalog-design.jpg',
    ogAlt: 'Nakhtal Furniture The Living Collection catalog designed by Coding Media',
    about: {
      t: ['What Is', 'Luxury Catalog and Lookbook Design', '?'],
      paras: [
        'A luxury catalog shows a premium range with large photos, generous white space and fewer products per page. A lookbook goes further: it shows the collection styled and in use, like a magazine, with product details kept short or moved to the back.',
        'Premium buyers judge the product by the catalog. A crowded page with ten items and small photos makes an expensive piece look ordinary, while a calm, photo-led spread helps it hold its price with retailers, architects and private clients.',
        'Coding Media has designed photo-led catalogs for furniture and home textile brands such as Nakhtal and Tri6. We have not designed a jewellery or fashion lookbook yet, and the portfolio below shows only real work.',
      ],
    },
    glanceWhat: 'Design of premium product catalogs and lookbooks with editorial, photo-led layouts',
    audience: 'Jewellery, fashion, furniture, home décor and lifestyle brands, and premium exporters',
    portfolioSub: 'Photo-led catalogs we designed for furniture and home textile brands. We have no jewellery or fashion lookbook in the portfolio yet.',
    portfolio: [
      { ...M.nakhtalLiving, title: 'Nakhtal Furniture', text: 'The Living Collection catalog' },
      { ...M.nakhtalHomeOffice, title: 'Nakhtal Furniture', text: 'Home and Office Collection' },
      study('bath-rug-catalogue-design', '/projects/tri6/cover.webp', 'Tri6 bath rug catalog design: landscape cover between two product pages', 'Tri6', 'Bath rug and home textile catalog'),
      { ...M.breathable, title: 'Maral Overseas', text: 'Fabric catalog for Breathable' },
    ],
    types: {
      t: ['Types of Luxury Catalogs and', 'Lookbooks', 'We Design'],
      sub: 'Formats for premium collections, retailers and private clients.',
      items: [
        { icon: 'Diamond', title: 'Jewellery catalog', text: 'Pieces on calm backgrounds with weight, metal and stone details kept short and consistent.' },
        { icon: 'TShirt', title: 'Fashion lookbook', text: 'Styled looks first, then a product page with codes, sizes and colours for buyers.' },
        { icon: 'Couch', title: 'Furniture and interiors catalog', text: 'Room settings, then each piece with finishes and dimensions.' },
        { icon: 'Lamp', title: 'Home décor collection', text: 'Seasonal or themed collections, styled as sets with prices on request.' },
        { icon: 'BookOpen', title: 'Brand book and collection story', text: 'Opening pages on the craft, materials and makers behind the range.' },
        { icon: 'Gift', title: 'Retail and private client edition', text: 'A short version for showrooms and private clients, with or without prices.' },
      ],
    },
    industriesSub: 'Brands whose products are bought on looks and trust as much as on specifications.',
    industries: {
      items: [
        { icon: 'Diamond', label: 'Jewellery', text: 'Fine and fashion jewellery collections for retailers and exporters.' },
        { icon: 'TShirt', label: 'Fashion and ethnic wear', text: 'Seasonal lookbooks for boutiques, wholesalers and buyers.' },
        { icon: 'Couch', label: 'Furniture', text: 'Collections in room settings, like the Nakhtal catalogs.' },
        { icon: 'Bed', label: 'Home textiles', text: 'Rugs, linen and furnishings by collection, like the Tri6 catalog.' },
        { icon: 'Lamp', label: 'Home décor and lighting', text: 'Décor and statement lighting shown styled in rooms.' },
        { icon: 'Gift', label: 'Gifting and handicrafts', text: 'Premium gift and craft ranges for corporate and export buyers.' },
      ],
    },
    get: {
      sub: 'What a premium catalog or lookbook needs beyond a standard product layout.',
      items: [
        { icon: 'Layout', title: 'An agreed art direction', text: 'Fonts, spacing and photo style fixed with you before the pages are built.' },
        { icon: 'Image', title: 'Full-page photo spreads', text: 'Opening and section spreads that lead with your best images.' },
        { icon: 'PenNib', title: 'Short, matched product text', text: 'Names, materials and sizes written to one style on every page.' },
        { icon: 'Printer', title: 'Print file with finish notes', text: 'Set up for the paper and cover finish you choose.' },
        { icon: 'FilePdf', title: 'Shareable PDF', text: 'A lighter copy for buyers, retailers and private clients.' },
        { icon: 'FolderOpen', title: 'Editable source files', text: 'Yours to keep for the next season or collection.' },
      ],
    },
    problem: P(['Does Your Catalog Make', 'Premium Products Look Ordinary', '?'], 'When a premium range is laid out like a price list, buyers compare it on price alone.', [
      'Many brands with beautiful products still use a crowded catalog: many items per page, small photos and long text. It saves pages but hides what makes each piece worth more.',
      'Retail buyers, architects and private clients see dozens of catalogs. If yours looks like the rest, the conversation turns to discounts.',
      'A luxury catalog or lookbook gives each piece space, leads with styled photos and keeps details short and consistent, so the collection is remembered for how it looks.',
    ], [r('Image', 'Large, photo-led pages'), r('Layout', 'Calm, consistent layouts'), r('BookOpen', 'A collection story up front'), r('Printer', 'Files ready for a premium print run')]),
    costT: ['Luxury Catalog and Lookbook Design', 'Price', ''],
    costLead: 'The price depends on the number of pages, how much photo editing and retouching is needed and the print finish you plan. Send your collection and a reference you like on WhatsApp for a quote.',
    costIncludes: 'the print-ready file, a shareable PDF, the cover, basic photo cleanup and the editable source files',
    factors: [
      { icon: 'FileText', label: 'Number of pages' },
      { icon: 'Image', label: 'Retouching needed' },
      { icon: 'Diamond', label: 'Number of pieces' },
      { icon: 'Printer', label: 'Print finish' },
      { icon: 'Clock', label: 'Your deadline' },
    ],
    faq: [
      { q: 'What is the difference between a catalog and a lookbook?', a: 'A catalog lists every product with its details so buyers can order. A lookbook shows the collection styled and in use, with fewer words, to sell the look. Many brands use both: a lookbook up front and product pages at the back.' },
      { q: 'Have you designed jewellery or fashion lookbooks before?', a: 'Not yet. The portfolio on this page shows photo-led catalogs for furniture and home textile brands, which use the same approach. You see the layout direction before the full catalog is designed.' },
      { q: 'Do you arrange the product photoshoot?', a: 'No. Photos come from you or your photographer. Before the shoot, you can get a list of the shots and angles the layout needs, so the photos fit the pages.' },
      { q: 'Can you suggest paper and finishes for printing?', a: 'The print file is set up for the finish you choose, such as matt lamination or spot UV on the cover, and notes go to your printer. The printing itself is done by your printer.' },
    ],
    related: ['catalog-design', 'furniture-catalog-design', 'handicraft-export-catalog-design'],
  }),
]
