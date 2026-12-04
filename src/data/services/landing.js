// Footer-only keyword pages (owner's buyer-intent keyword plan, 4 Dec 2026).
// They use the shared service page design (ServiceDetailPage.jsx) but stay
// out of the header Services menu (menu: false); the footer links to them.
//
// Every sample, table and figure comes from real client work already on the
// site (src/data/projects.js, src/data/mockups.js, public/portfolio/):
// AS Technology, Aditya Enterprises, Adarsh Udyog, AG Light, Helium Foils,
// Microtek, Roadrock, Intellibyte, Robotek, Nakhtal, Tri6 and Soft Comfort.
// The mattress size chart lists the standard Indian sizes, not a client's
// range. Price per page comes from pricing.js (CAT_PAGE).
import { svc } from './shared'
import { MOCKUPS as M } from '../mockups'
import { CATALOG_PACKAGE } from '../catalogDesign'

const cs = (slug) => `/case-studies/${slug}/`
// A real case study, shown as a linked card with a caption.
const study = (slug, src, alt, title, text) => ({ src, alt, width: 1600, height: 1000, to: cs(slug), title, text })
// A single catalogue page, shown whole (not cropped) in the portfolio grid.
const page = (src, alt, title, text, to) => ({ src, alt, width: 900, height: 1273, page: true, title, text, ...(to && { to }) })
const P = (t, sub, paras, results) => ({ t, sub, paras, results })
const r = (icon, label) => ({ icon, label })

const CATALOGUE_GET = {
  sub: 'Two versions of one design: a file for your printer and a light PDF for WhatsApp, so buyers see the same catalogue on paper and on the phone.',
  items: [
    { icon: 'Printer', title: 'Print-ready catalogue PDF', text: 'A CMYK file with bleed, set up for the printer you already use.' },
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
  // 1. Industrial catalogue design services for manufacturers
  svc('design', {
    menu: false,
    id: 'industrial-catalogue-design',
    footerLabel: 'Industrial catalogue design',
    path: '/industrial-catalogue-design-service/',
    name: 'Industrial Catalogue Design',
    icon: 'Factory',
    short: 'Catalogues for machinery, fabrication and engineering products.',
    faqName: 'industrial catalogue design',
    seo: { title: '', description: '' },
    h1: ['', 'Industrial Catalogue Design', 'Services for Manufacturers'],
    intro: 'We design industrial product catalogues for manufacturers: one clear page per machine or product group, spec tables buyers can compare, and a print file plus WhatsApp PDF.',
    points: ['Spec tables with models side by side', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Gear', label: 'Machine pages' },
      { icon: 'ListChecks', label: 'Spec tables' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/industrial-catalogue-design.jpg',
    ogAlt: 'AS Technology jewellery machinery catalogue designed by Coding Media: cover between two machine pages',
    about: {
      t: ['What Is', 'Industrial Catalogue Design', '?'],
      paras: [
        'Industrial catalogue design is the layout of machines, parts or fabricated products into a printed book or PDF that purchase teams and engineers can use to shortlist a product. Each item gets photos, a short feature list and a table of capacities, power, dimensions and weight.',
        'Manufacturers need one when buyers keep asking for the same data sheets, or when a sales team visits plants with a mix of old leaflets. A planned catalogue puts the whole range in one order, so a buyer can turn to the right machine and check the numbers before calling.',
        'Coding Media has designed catalogues for a jewellery machinery supplier, a steel fabrication company and a facade panel maker. The work runs online from Jaipur, so a factory in Gujarat, Maharashtra or Madhya Pradesh gets the same process.',
      ],
    },
    glanceWhat: 'Design of product catalogues for machinery, fabrication, engineering and building material manufacturers',
    audience: 'Manufacturers, machinery suppliers, fabricators and industrial exporters',
    portfolioSub: 'Industrial catalogues and brochures we designed for manufacturers and suppliers. Open a case study to see the brief and the finished pages.',
    portfolio: [
      study('jewellery-machinery-catalogue-design', '/projects/as-technology/cover.webp', 'AS Technology jewellery machinery catalogue design: cover between two machine pages', 'AS Technology', 'Jewellery 3D printers and casting machines'),
      study('steel-fabrication-catalogue-design', '/projects/aditya-enterprises/cover.webp', 'Aditya Enterprises steel fabrication catalogue design: cover between storage and material handling pages', 'Aditya Enterprises', 'Steel fabrication and material handling'),
      study('facade-panel-catalogue-design', '/projects/adarsh-udyog/cover.webp', 'Adarsh Udyog facade panel catalogue design: cover between two facade pattern pages', 'Adarsh Udyog', 'Facade panels and building materials'),
      study('pharma-packaging-brochure-design', '/projects/helium-foils/cover.webp', 'Helium Foils packaging product brochure design: cover between two product pages', 'Helium Foils', 'Pharma packaging materials'),
      { ...M.microtek, title: 'Microtek Transformers', text: 'Power transformer brochure' },
      { ...M.roadrock, title: 'Roadrock', text: 'Heavy equipment rental brochure' },
    ],
    sample: {
      t: ['Industrial Catalogue', 'Project Sample', ''],
      sub: 'One page from the AS Technology catalogue, and the spec table on it as you would read it.',
      title: 'AS Technology jewellery machinery catalogue',
      image: { src: '/projects/as-technology/page-21-burnout-furnace.webp', width: 900, height: 1273, alt: 'AS Technology catalogue page for the burnout furnace: machine photo, feature list and a specification table comparing models KTE6, KTE12 and KTE16' },
      paras: [
        'AS Technology sells more than 40 machines and consumables, and some come in three to five models. Every machine got its own page with a red name tab, photos, a short feature list and one spec table.',
        'Where a machine comes in more than one size, the models sit side by side in the same table. A workshop owner can see which burnout furnace fits their flask count and power supply without calling sales.',
      ],
      table: {
        caption: 'Burnout furnace specification, as printed in the catalogue',
        head: ['Specification', 'KTE6', 'KTE12', 'KTE16'],
        rows: [
          ['Flask capacity', '6', '12', '18'],
          ['Power supply', '1Φ, 230V AC, 6 kW', '3Φ, 440V AC, 9 kW', '3Φ, 440V AC, 12 kW'],
          ['Overall dimension (mm)', '749 x 559 x 1422', '965 x 712 x 1397', '965 x 712 x 1651'],
          ['Net weight', '180 kg', '325 kg', '300 kg'],
        ],
      },
      to: cs('jewellery-machinery-catalogue-design'),
      toLabel: 'Read the AS Technology case study',
    },
    types: {
      t: ['Types of Industrial', 'Catalogues', 'We Design'],
      sub: 'Pick the format your buyers use. Many manufacturers order a full catalogue and short product leaflets together.',
      items: [
        { icon: 'Gear', title: 'Machinery catalogue', text: 'One page per machine with photos, features and a spec table, with models side by side where sizes differ.' },
        { icon: 'Factory', title: 'Fabrication and engineering catalogue', text: 'Products grouped by segment, such as storage, racks and material handling, with a photo grid for each.' },
        { icon: 'Buildings', title: 'Building material catalogue', text: 'Panels, tiles and finishes shown by pattern or style, with a material specification page.' },
        { icon: 'Wrench', title: 'Spare parts and components', text: 'Part numbers, sizes and fitment in tables that dealers and maintenance teams can search quickly.' },
        { icon: 'Airplane', title: 'Export catalogue', text: 'English catalogues for overseas buyers and trade fairs, with company profile and certifications up front.' },
        { icon: 'FileText', title: 'Product data sheets', text: 'Single-page sheets in the catalogue style, so sales can send one machine on WhatsApp.' },
      ],
    },
    industriesSub: 'Manufacturing sectors where a technical catalogue does most of the early selling.',
    industries: {
      items: [
        { icon: 'Gear', label: 'Industrial machinery', text: 'Machines with capacity, power and dimension tables, like the AS Technology catalogue.' },
        { icon: 'Factory', label: 'Steel fabrication', text: 'Storage, racks, trolleys and pallets in photo grids, like the Aditya Enterprises catalogue.' },
        { icon: 'Buildings', label: 'Building materials', text: 'Facade panels and finishes by style and material, like the Adarsh Udyog catalogue.' },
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
      'Buyers then compare you with a supplier whose catalogue shows every model in one table. Your machine may suit them better, but they cannot see that without a call.',
      'A planned industrial catalogue puts every product in the same page layout with the same table columns, so the numbers are easy to compare and there is one current version to send.',
    ], [r('ListChecks', 'Models compared in one table'), r('FileText', 'One page per machine or group'), r('DeviceMobile', 'A PDF sales can send on WhatsApp'), r('ArrowsClockwise', 'One file to update when specs change')]),
    costT: ['Industrial Catalogue Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of pages. A catalogue with one page per machine costs more than a short range overview, because each page has its own table and photos.',
    costIncludes: CATALOGUE_INCLUDES,
    factors: CATALOGUE_FACTORS,
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'How much does industrial catalogue design cost?', a: 'The total depends on the number of machines or product groups. An 8-page catalogue is the usual starting size: cover, company page, five product pages and a back cover. You get a fixed quote on WhatsApp before work starts.' },
      { q: 'Can you put several models of one machine in one table?', a: 'Yes. Models sit in columns of the same spec table, as in the AS Technology catalogue, where the KTE6, KTE12 and KTE16 burnout furnaces are compared on flask capacity, power supply, size and weight.' },
      { q: 'We only have Excel sheets and phone photos. Is that enough?', a: 'Yes. Send the sheets, photos and any old brochure. The data is arranged into tables, photos are cleaned up, and you are told before design starts if any picture is too small to print well.' },
      { q: 'Do you design catalogues for export buyers?', a: 'Yes. Export catalogues are written in clear English, with your company profile, certifications and contact details at the front. Helium Foils, for example, shows its export markets on a map page.' },
    ],
    related: ['catalog-design', 'brochure-design', 'catalog-website'],
  }),

  // 2. Electrical product catalogue design services
  svc('design', {
    menu: false,
    id: 'electrical-catalogue-design',
    footerLabel: 'Electrical catalogue design',
    path: '/electrical-product-catalogue-design-service/',
    name: 'Electrical Product Catalogue Design',
    icon: 'Lightning',
    short: 'Catalogues for lighting, cables, switchgear and electrical products.',
    faqName: 'electrical product catalogue design',
    seo: { title: '', description: '' },
    h1: ['', 'Electrical Product Catalogue', 'Design Services'],
    intro: 'We design electrical product catalogues with product tables and specifications that contractors and dealers can check fast, for print and as a WhatsApp PDF.',
    points: ['Product tables with size, wattage and ratings', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Lightbulb', label: 'Lighting and electricals' },
      { icon: 'ListChecks', label: 'Product tables' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/electrical-catalogue-design.jpg',
    ogAlt: 'AG Light LED lighting catalogue designed by Coding Media: printed catalogue covers',
    about: {
      t: ['What Is', 'Electrical Product Catalogue Design', '?'],
      paras: [
        'Electrical product catalogue design lays out lights, cables, switches, panels or transformers with the numbers a buyer checks first: size, wattage, voltage, current rating, colour temperature and finish. The tables matter as much as the photos.',
        'Contractors, electricians and dealers often choose between ten similar models. If every product page uses the same table columns, they can compare a 600 mm light with a 900 mm one in seconds, on paper or on a phone.',
        'Our electrical work includes the AG Light Customz catalogue, with seven LED light series and their size and wattage tables, and a brochure for Microtek Transformers. Projects run online from Jaipur for makers anywhere in India.',
      ],
    },
    glanceWhat: 'Design of product catalogues for lighting, cable, switchgear, transformer and electrical accessory makers',
    audience: 'Electrical manufacturers, lighting brands, distributors and dealers',
    portfolioSub: 'Electrical catalogue and brochure work for real clients, including pages from the AG Light LED catalogue.',
    caseStudy: { to: cs('led-lighting-catalogue-design'), label: 'Read the AG Light catalogue case study' },
    portfolio: [
      study('led-lighting-catalogue-design', '/projects/ag-light/cover.webp', 'AG Light LED lighting catalogue design: cover between two product table pages', 'AG Light', 'LED lighting catalogue, 7 series'),
      { ...M.agLight, title: 'AG Light Customz catalogue', text: 'Printed catalogue covers' },
      { ...M.microtek, title: 'Microtek Transformers', text: 'Power transformer brochure' },
      page('/projects/ag-light/page-08-surface-profile-driver-inside.webp', 'AG Light catalogue page: aluminium surface profile lights with section drawings and a size and wattage table', 'Linear series page', 'Profiles with section drawings'),
      page('/projects/ag-light/page-11-concealed-profile.webp', 'AG Light catalogue page: concealed profile lights listed by cutout, outer size and height', 'Concealed series page', 'Cutout and size tables'),
      page('/projects/ag-light/page-14-non-magnetic-combinations.webp', 'AG Light catalogue page: non-magnetic track light combinations with their wattage', 'Non-magnetic series page', 'Ready combinations with wattage'),
    ],
    sample: {
      t: ['Electrical Catalogue', 'Project Sample', ''],
      sub: 'A product table page from the AG Light LED catalogue, and the first table on it.',
      title: 'AG Light LED lighting catalogue',
      image: { src: '/projects/ag-light/page-04-hanging-lights.webp', width: 900, height: 1272, alt: 'AG Light catalogue page: round donut, triangle, square and rectangle linear lights, each with a table of size, diameter and wattage' },
      paras: [
        'AG Light makes most fixtures in several sizes, so one light can have seven size and wattage options. Each fixture has a photo beside a table of size, section and wattage, and each series closes with a general specifications block: materials, finish, LED make, CCT, dimming and rated life.',
        'A lighting contractor can compare a round donut light with a triangle linear light row by row, and custom items are marked so the buyer knows to ask for a quote.',
      ],
      table: {
        caption: 'Round Donut Light, as printed in the AG Light catalogue',
        head: ['Size (mm)', 'Section', 'Wattage'],
        rows: [
          ['300', 'W-50 x H-60', '30 W'],
          ['450', 'W-50 x H-60', '36 W'],
          ['600', 'W-50 x H-60', '40 W'],
          ['750', 'W-50 x H-60', '50 W'],
          ['900', 'W-50 x H-60', '80 W'],
          ['1200', 'W-50 x H-60', '120 W'],
          ['1500', 'W-50 x H-60', '150 W'],
        ],
      },
      to: cs('led-lighting-catalogue-design'),
      toLabel: 'See the full AG Light catalogue',
    },
    types: {
      t: ['Types of Electrical', 'Catalogues', 'We Design'],
      sub: 'Catalogues for the way electrical products are sold: through dealers, contractors and project buyers.',
      items: [
        { icon: 'Lightbulb', title: 'Lighting catalogue', text: 'Light series with room photos, then size, wattage, CCT and finish tables for each fixture.' },
        { icon: 'Lightning', title: 'Switchgear and wiring devices', text: 'Switches, MCBs and accessories by range and rating, with codes and pack quantities for dealers.' },
        { icon: 'Plug', title: 'Cables and wires', text: 'Cable types with core, size, current rating and colour in tables that electricians can read.' },
        { icon: 'Gear', title: 'Transformers and panels', text: 'Equipment pages with ratings, dimensions and applications for project and utility buyers.' },
        { icon: 'Receipt', title: 'Dealer price list', text: 'A short list of codes and rates that is easy to update each season.' },
        { icon: 'ArrowsClockwise', title: 'Catalogue redesign', text: 'Old electrical catalogues rebuilt with one table layout, so new and old models fit together.' },
      ],
    },
    industriesSub: 'Electrical products we design catalogues for.',
    industries: {
      items: [
        { icon: 'Lightbulb', label: 'LED and commercial lighting', text: 'Series, sizes and wattage tables, like the AG Light catalogue.' },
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
      'Many electrical catalogues grow model by model. One page lists wattage first, the next lists size first, and some ratings sit in a separate price list.',
      'A contractor working on a quote does not have time for that. They message you to ask, or they pick a brand whose catalogue answers the question on the page.',
      'A planned catalogue gives every product the same table, in the same place, with the same units. Contractors find the rating they need and your sales team answers fewer basic questions.',
    ], [r('ListChecks', 'Same table columns on every page'), r('MagnifyingGlass', 'Ratings and sizes easy to find'), r('DeviceMobile', 'A PDF that opens fast on site'), r('ArrowsClockwise', 'Easy to add new models')]),
    costT: ['Electrical Catalogue Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of pages and how large the product tables are. A catalogue with seven light series and full tables has more pages than a short dealer list.',
    costIncludes: CATALOGUE_INCLUDES,
    factors: CATALOGUE_FACTORS,
    package: CATALOG_PACKAGE,
    faq: [
      { q: 'How much does electrical product catalogue design cost?', a: 'The total depends on how many products and tables you have. An 8-page catalogue (cover, company page, five product pages and a back cover) is a common first size. You get a fixed quote before work starts.' },
      { q: 'Can you design product tables with wattage, size and ratings?', a: 'Yes. Every product gets the same table, with the columns your buyers check: for lights that is size, section and wattage, as in the AG Light catalogue; for cables it could be core, size and current rating.' },
      { q: 'Can you add section drawings and technical diagrams?', a: 'Yes, if you send the drawings or a clear sketch. The AG Light catalogue shows section drawings of its aluminium profiles, so contractors can plan the ceiling cutout.' },
      { q: 'How do you show custom or made-to-order products?', a: 'Standard sizes go in the table, and custom items are marked clearly. In the AG Light catalogue, custom items read Customized or Custom Sizes Available in the size column, so a buyer knows to ask for a quote.' },
    ],
    related: ['catalog-design', 'catalog-website', 'label-design'],
  }),

  // 3. Mattress catalogue design services
  svc('design', {
    menu: false,
    id: 'mattress-catalogue-design',
    footerLabel: 'Mattress catalogue design',
    path: '/mattress-catalogue-design-service/',
    name: 'Mattress Catalogue Design',
    icon: 'Bed',
    short: 'Catalogues for mattress and bedding brands, with size charts.',
    faqName: 'mattress catalogue design',
    seo: { title: '', description: '' },
    h1: ['', 'Mattress Catalogue', 'Design Services'],
    intro: 'We design mattress catalogues with model comparison pages, size charts and layer details, so dealers and buyers can pick the right mattress from print or a WhatsApp PDF.',
    points: ['Size charts and model comparison pages', 'Print-ready file and WhatsApp PDF'],
    badges: [
      { icon: 'Bed', label: 'Model pages' },
      { icon: 'Ruler', label: 'Size charts' },
      { icon: 'WhatsappLogo', label: 'PDF for WhatsApp' },
    ],
    ogImage: '/brand/og/mattress-catalogue-design.jpg',
    ogAlt: 'Soft Comfort mattress brochure covers designed by Coding Media',
    about: {
      t: ['What Is', 'Mattress Catalogue Design', '?'],
      paras: [
        'Mattress catalogue design lays out each mattress model with a bedroom photo, a cutaway of its layers, its comfort level and the sizes and thicknesses it comes in. Dealers keep it at the counter and send the PDF to customers who ask on WhatsApp.',
        'Most buyers compare two or three models before they decide. A comparison page that lines up thickness, feel, core and warranty helps a dealer close the sale without calling the factory.',
        'Coding Media has designed brochure and catalogue pages for Soft Comfort, a mattress brand whose website we also built, and catalogues for furniture and home textile makers such as Nakhtal and Tri6.',
      ],
    },
    glanceWhat: 'Design of mattress and bedding catalogues with model pages, size charts and comparison tables',
    audience: 'Mattress manufacturers, bedding brands, furniture showrooms and dealers',
    portfolioSub: 'Mattress, furniture and home textile catalogues we designed. Soft Comfort is a mattress brand we work with; its website is live too.',
    portfolio: [
      { src: '/portfolio/mattress-catalogue.webp', alt: 'Soft Comfort mattress brochure design: three printed covers with a bedroom photo and the title Loving Partner Mattress', title: 'Soft Comfort mattress brochure', text: 'Cover design' },
      { src: '/portfolio/furniture-catalogue.webp', alt: 'Mattress catalogue spreads: bed and mattress model pages with tables, and a fabric swatch page', title: 'Mattress catalogue spreads', text: 'Model pages and fabric options' },
      { ...M.nakhtalLiving, title: 'Nakhtal Furniture', text: 'The Living Collection catalogue' },
      { ...M.nakhtalHomeOffice, title: 'Nakhtal Furniture', text: 'Home and Office Collection' },
      study('bath-rug-catalogue-design', '/projects/tri6/cover.webp', 'Tri6 bath rug catalogue design: landscape cover between two product pages', 'Tri6', 'Bath rug and home textile catalogue'),
      { src: '/projects/websites/softcomfort.webp', alt: 'Soft Comfort Mattress website designed by Coding Media', width: 800, height: 500, href: 'https://softcomfort.in/', name: 'Soft Comfort Mattress', domain: 'softcomfort.in' },
    ],
    sample: {
      t: ['Mattress Catalogue', 'Size Chart and Model Comparison', ''],
      sub: 'How we lay out the two pages mattress buyers look for first.',
      title: 'Mattress catalogue model pages',
      image: { src: '/portfolio/furniture-catalogue.webp', width: 640, height: 480, alt: 'Mattress catalogue spreads with a bed photo, mattress model pages with tables and a fabric swatch page' },
      wide: true,
      paras: [
        'Each model page carries a bedroom photo, a cutaway of the layers, the feel (soft, medium or firm) and a small table of thickness options. A comparison page then lines up the models on thickness, feel, core, cover fabric and warranty, filled in from your own product sheet.',
        'The size chart lists the sizes you make. Most Indian brands sell the standard lengths and widths below, in inches, plus custom sizes on order.',
      ],
      table: {
        caption: 'Standard mattress sizes in India (inches), laid out as a catalogue size chart',
        head: ['Size', 'Width', 'Lengths'],
        rows: [
          ['Single', '36', '72, 75, 78'],
          ['Double', '48', '72, 75, 78'],
          ['Queen', '60', '72, 75, 78'],
          ['King', '72', '72, 75, 78'],
        ],
      },
      note: 'Model names, thicknesses and warranty terms come from your own range. We do not have a mattress case study page yet.',
    },
    types: {
      t: ['Types of Mattress', 'Catalogues', 'We Design'],
      sub: 'Formats for dealers, showrooms and online enquiries.',
      items: [
        { icon: 'Bed', title: 'Full mattress range catalogue', text: 'Every model with its photo, layers, feel, thickness options and size chart.' },
        { icon: 'Table', title: 'Model comparison sheet', text: 'One page that compares your models on thickness, feel, core, fabric and warranty.' },
        { icon: 'Ruler', title: 'Size and price list', text: 'Sizes and rates in one table for dealers, easy to update each season.' },
        { icon: 'Storefront', title: 'Dealer and showroom brochure', text: 'A short brochure for the counter that points buyers to the right model.' },
        { icon: 'Armchair', title: 'Bedding and furniture catalogue', text: 'Pillows, protectors, beds and sofas in the same design as your mattresses.' },
        { icon: 'FilePdf', title: 'WhatsApp PDF catalogue', text: 'A light PDF that dealers can forward to customers in one tap.' },
      ],
    },
    industriesSub: 'Businesses that sell mattresses and sleep products.',
    industries: {
      items: [
        { icon: 'Factory', label: 'Mattress manufacturers', text: 'Full range catalogues for dealers and distributors.' },
        { icon: 'Storefront', label: 'Furniture showrooms', text: 'Mattress and bed ranges with sizes and prices.' },
        { icon: 'Bed', label: 'Bedding and home textiles', text: 'Pillows, sheets and protectors by size, like the Tri6 home textile catalogue.' },
        { icon: 'Armchair', label: 'Furniture makers', text: 'Beds and bedroom sets with finishes, like the Nakhtal catalogues.' },
        { icon: 'Buildings', label: 'Hotel and hospital suppliers', text: 'Bulk mattress ranges with specifications for project buyers.' },
        { icon: 'ShoppingCart', label: 'Online mattress brands', text: 'PDF catalogues and comparison pages that match your website.' },
      ],
    },
    get: { ...CATALOGUE_GET, items: CATALOGUE_GET.items.map((g) => (g.title === 'Product and spec tables' ? { ...g, title: 'Size charts and comparison tables', text: 'A size chart and a model comparison table, laid out the same way on every page.' } : g)) },
    problem: P(['Do Customers Ask', 'Which Mattress Is Which', '?'], 'When models look alike on paper, dealers end up explaining the whole range on every call.', [
      'Mattress ranges often have several models with similar names and photos. The difference sits in the layers, thickness and feel, which many catalogues mention only in small text.',
      'Customers then ask the dealer, the dealer calls the factory, and the sale slows down. Some customers pick on price alone because they cannot see what the extra money buys.',
      'A catalogue with a model comparison page and a clear size chart shows the difference at a glance, so dealers can guide the buyer to the right model.',
    ], [r('Table', 'Models compared on one page'), r('Ruler', 'Sizes in one clear chart'), r('Stack', 'Layers shown, not just named'), r('DeviceMobile', 'A PDF dealers can forward')]),
    costT: ['Mattress Catalogue Design', 'Price', 'Per Page'],
    costLead: 'The total depends on the number of models and pages. A short dealer brochure with a comparison page costs less than a full range catalogue with bedding and furniture.',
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
      { q: 'How much does mattress catalogue design cost?', a: 'The total depends on how many models and pages you need. An 8-page catalogue covers a cover, a brand page, five model or comparison pages and a back cover. You get a fixed quote before work starts.' },
      { q: 'Have you designed mattress catalogues before?', a: 'Yes. We designed brochure and catalogue pages for Soft Comfort, a mattress brand whose website we also built, shown in the portfolio above. We do not have a mattress case study page yet; furniture and home textile catalogues for Nakhtal and Tri6 are on the site.' },
      { q: 'Can you show the layers inside each mattress?', a: 'Yes. Send a cutaway photo or a list of layers with their thickness, and each model page gets a layer diagram, so buyers can see what is inside the mattress.' },
      { q: 'Which sizes should a mattress catalogue show?', a: 'The sizes you actually make. Most Indian brands list single, double, queen and king in 72, 75 and 78 inch lengths, plus custom sizes. The size chart follows your own list.' },
    ],
    related: ['catalog-design', 'furniture-website', 'packaging-design'],
  }),

  // 4. Company profile design services in Jaipur
  svc('design', {
    menu: false,
    id: 'company-profile-design',
    footerLabel: 'Company profile design',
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
        'We plan the pages with you, tidy the text and design the profile in your brand style. The studio is in Jaipur, and clients across India work with us over WhatsApp, email and calls.',
      ],
    },
    glanceWhat: 'Design of company profiles and corporate profiles for print and PDF',
    audience: 'Manufacturers, exporters, service companies, startups and contractors',
    portfolioSub: 'Company profiles and the company pages of brochures and catalogues we designed.',
    portfolio: [
      { ...M.intellibyte, title: 'Intellibyte Digital Systems', text: 'Company profile for an AI public safety platform' },
      { ...M.heliumFoils, title: 'Helium Foils', text: 'Brochure with a company profile section' },
      { ...M.robotek, title: 'Robotek Science', text: 'Brochure for STEM and robotics programs' },
      { ...M.microtek, title: 'Microtek Transformers', text: 'Company and product brochure' },
      page('/projects/aditya-enterprises/page-02-about.webp', 'Aditya Enterprises catalogue about us page: what the company does and the industries it serves', 'Aditya Enterprises', 'About us page', cs('steel-fabrication-catalogue-design')),
      page('/projects/as-technology/page-03-vision-mission.webp', 'AS Technology catalogue page with the company vision and mission', 'AS Technology', 'Vision and mission page', cs('jewellery-machinery-catalogue-design')),
    ],
    sample: {
      t: ['Company Profile', 'Project Sample', ''],
      sub: 'The company profile page from the Helium Foils brochure, and the four figures on it.',
      title: 'Helium Foils company profile page',
      image: { src: '/projects/helium-foils/page-02-about.webp', width: 900, height: 1273, alt: 'Helium Foils brochure about us page: company story, certifications statement, four key figures, a product index and certification logos' },
      paras: [
        'Helium Foils is the packaging division of Helium Export Private Limited in Jaipur. One page tells a buyer who the company is, which certifications it holds and what it sells, with an index of all 15 product lines and their page numbers.',
        'Four figures sit in a row so they can be read in seconds, and the certification logos run along the foot of the page.',
      ],
      table: {
        caption: 'Key figures on the Helium Foils profile page',
        head: ['Figure', 'What it tells the buyer'],
        rows: [
          ['5.35 micron', 'Thinnest bare aluminium foil jumbo rolls'],
          ['9', 'Colours of printing on lidding, blister and strip foils'],
          ['18+', 'Export markets across six continents'],
          ['15', 'Packaging product lines in one portfolio'],
        ],
      },
      to: cs('pharma-packaging-brochure-design'),
      toLabel: 'Read the Helium Foils case study',
    },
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
]
