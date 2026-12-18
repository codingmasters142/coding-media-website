// Starting prices, delivery times and buyer-intent meta tags for the service
// pages (owner's request, 4 Dec 2026). Merged into each service in index.js.
//
// - from: starting price in INR as given by the owner. null = no price given,
//   the page asks for a quote instead. Never invent a price here.
//     Catalog design ₹599, websites ₹24,000, SEO and GEO ₹18,000 a month,
//     AI agents ₹96,000, packaging design ₹4,000 per product, book design
//     ₹600 per page, brochure design ₹599 per page (owner, 10 Dec 2026).
// - per: 'month' for monthly plans, 'page' for catalogs, 'product' for packaging.
// - time: shortest delivery time for a simple project ("from 1 week").
//   start: true means it is when the monthly work starts, not a delivery date.
//   Times are estimates built from the owner's "1 week", to be confirmed.
// - title / desc: meta title (up to 60 characters) and description
//   (140 to 160) written around what buyers ready to hire search for.

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`

const WEB = 24000
const AI = 96000
// Catalog design is priced per page (same rate as CATALOG_PRICE in
// src/data/catalogDesign.js). The three catalog landing pages use it.
const CAT_PAGE = 599
// Packaging design starts from ₹4,000 per product and book design from ₹600
// per page (owner, 10 Dec 2026).
export const PACK_PRODUCT = 4000
export const BOOK_PAGE = 600
// Brochure design starts from ₹599 per page (owner, 10 Dec 2026).
export const BROCHURE_PAGE = 599
// International pages (owner, 17 Dec 2026): USD prices for buyers outside
// India. Catalog design USD 20 per page; packaging design USD 120 per master
// design (size and SKU versions extra or quoted). GBP, AED and AUD are shown
// as approximate conversions at the rates below (AED is pegged to the USD).
export const INTL_PRICE = {
  catalogPage: 20,
  packagingMaster: 120,
  rates: { GBP: 0.77, AED: 3.6725, AUD: 1.51 },
  ratesDate: 'December 2026',
}

export const SERVICE_PRICING = {
  // Business software (owner, 6 Dec 2026): quoted per project, no owner price yet.
  'hospital-management-software': {
    from: null, time: '1 week', start: true,
    title: 'Hospital Management Software & Clinic CRM | Coding Media',
    desc: 'Hospital and clinic management software: appointments, OPD, IPD, patient records, billing, pharmacy, lab and WhatsApp reminders. Get a module-wise quote.',
  },
  'restaurant-pos-software': {
    from: null, time: '1 week', start: true,
    title: 'Restaurant POS & Management Software | Coding Media',
    desc: 'Restaurant POS software with billing, QR table ordering, kitchen display, recipe-based stock and loyalty for cafés, QSRs and chains. Get a quote.',
  },
  'hotel-management-software': {
    from: null, time: '1 week', start: true,
    title: 'Hotel Management Software & PMS | Coding Media',
    desc: 'Hotel PMS software with a reservation chart, front desk, housekeeping, guest billing, banquets and OTA bookings via your channel manager. Get a quote.',
  },
  'hrms-payroll-software': {
    from: null, time: '1 week', start: true,
    title: 'HRMS & Payroll Software Development | Coding Media',
    desc: 'HRMS and payroll software with mobile attendance, leave approvals, payroll, payslips, appraisals and a hiring tracker for growing teams. Get a quote.',
  },
  'real-estate-crm': {
    from: null, time: '1 week', start: true,
    title: 'Real Estate CRM Software for Builders | Coding Media',
    desc: 'Real estate CRM for builders and brokers: portal and ad leads, site visits, follow-ups, unit inventory, bookings and payment reminders. Get a quote.',
  },
  'erp-software-development': {
    from: null, time: '1 week', start: true,
    title: 'Custom ERP Software Development Company | Coding Media',
    desc: 'Custom ERP software for manufacturers, traders and distributors: sales, purchase, inventory, production, Tally export and reports. Get a quote.',
  },
  'custom-crm-development': {
    from: null, time: '1 week', start: true,
    title: 'Custom CRM Development Company | Coding Media',
    desc: 'Custom CRM and company management software: leads, deal pipeline, quotations, tasks, service requests and WhatsApp reminders. Get a quote.',
  },
  'event-management-software': {
    from: null, time: '1 week', start: true,
    title: 'Event Management Software Development | Coding Media',
    desc: 'Event management software for planners and venues: bookings, guest lists, RSVP, QR tickets and check-in, vendor tasks and payments. Get a quote.',
  },
  'manufacturing-management-software': {
    from: null, time: '1 week', start: true,
    title: 'Manufacturing Management Software | Coding Media',
    desc: 'Manufacturing software for factories: work orders, BOM, raw material stock, production stages, quality checks and dispatch. Get a quote.',
  },
  'school-management-software': {
    from: null, time: '1 week', start: true,
    title: 'School Management Software & ERP | Coding Media',
    desc: 'School management software for admissions, fees, attendance, timetables, exams, report cards and WhatsApp updates to parents. Get a quote.',
  },
  // Industry pages (owner's 60-topic brief, 6 Dec 2026). Same owner prices as
  // the parent service: websites from ₹24,000, catalog design ₹599 per page,
  // AI agents from ₹96,000, packaging from ₹4,000 per product, brochures from
  // ₹599 per page; social media is quoted.
  'real-estate-website': {
    from: WEB, time: '2 weeks',
    title: 'Real Estate Website Development Agency in Jaipur',
    desc: 'Real estate website development for builders and brokers: project pages, plot and flat filters and site-visit enquiries on WhatsApp. From ₹24,000. Get a quote.',
  },
  'restaurant-website': {
    from: WEB, time: '1 week',
    title: 'Restaurant Website Design with Online Ordering',
    desc: 'Restaurant website design with an editable menu, online ordering, table booking and local SEO. From ₹24,000, ready from 1 week. Send your menu for a quote.',
  },
  'school-website': {
    from: WEB, time: '2 weeks',
    title: 'School Website Design with Online Admissions',
    desc: 'School website design with online admission forms, a notice board, event gallery and local SEO. From ₹24,000. Send your admission dates for a quote.',
  },
  'hotel-website': {
    from: WEB, time: '2 weeks',
    title: 'Hotel Website Design with a Booking Engine',
    desc: 'Hotel and resort website design with room pages, a connected booking engine for direct bookings and local SEO. From ₹24,000. Send your room list for a quote.',
  },
  'diagnostic-lab-website': {
    from: WEB, time: '2 weeks',
    title: 'Diagnostic Lab Website Development | Test Booking',
    desc: 'Diagnostic lab website development with test search, prices, preparation notes and home collection booking. From ₹24,000. Send your test list for a quote.',
  },
  'jewellery-ecommerce-website': {
    from: WEB, time: '2 weeks',
    title: 'Jewellery E-commerce Website Development Company',
    desc: 'E-commerce websites for jewellery brands: purity, weight and size on every product, size guides and secure payments. From ₹24,000. Get a quote on WhatsApp.',
  },
  'dental-social-media': {
    from: null, time: '1 week', start: true,
    title: 'Social Media Marketing Agency for Dentists in Jaipur',
    desc: 'Instagram and Facebook marketing for dental clinics: treatment posts, doctor reels and local ads for appointment enquiries. Starts within 1 week. Get a quote.',
  },
  'coaching-social-media': {
    from: null, time: '1 week', start: true,
    title: 'Social Media Marketing for Coaching Institutes',
    desc: 'Admission campaigns for coaching institutes: faculty reels, results posts and lead form ads for new batches. Work starts within 1 week. Get a monthly quote.',
  },
  'car-dealer-facebook-ads': {
    from: null, time: '1 week', start: true,
    title: 'Facebook Ads Agency for Car Dealerships | Coding Media',
    desc: 'Facebook and Instagram lead ads for car showrooms and used car dealers: test drive forms, launch campaigns and stock ads. Starts within 1 week. Get a quote.',
  },
  'furniture-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Furniture Catalog Design Company | ₹599 per Page',
    desc: 'Furniture product catalog design with dimensions, finishes and product codes for dealers. ₹599 per page, print file and WhatsApp PDF. Get a quote.',
  },
  'lighting-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Lighting Catalog Design with Spec Tables | ₹599/Page',
    desc: 'LED and lighting product catalog design with wattage, size, CCT and IP rating tables for each series. ₹599 per page, print file and WhatsApp PDF. Get a quote.',
  },
  'textile-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Textile Fabric Catalog Design in India | ₹599/Page',
    desc: 'Textile and fabric catalog design with close-ups, composition, GSM and article numbers for buyers. ₹599 per page, print file and WhatsApp PDF. Get a quote.',
  },
  'tile-sanitaryware-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Tile and Sanitaryware Catalog Design | ₹599/Page',
    desc: 'Tile and sanitaryware catalog design for manufacturers: series pages, sizes, finishes, codes and room photos. ₹599 per page, print file and PDF. Get a quote.',
  },
  'handicraft-export-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Handicraft Export Catalog Design in Jaipur | ₹599/Page',
    desc: 'Export catalog design for Jaipur handicraft and home decor businesses: item codes, sizes, materials and MOQ for overseas buyers. ₹599 per page. Get a quote.',
  },
  'cosmetics-packaging-design': {
    from: PACK_PRODUCT, per: 'product', time: '1 week',
    title: 'Cosmetics Packaging Design Agency | Coding Media',
    desc: 'Cosmetics packaging and label design for skincare and haircare brands: boxes, bottles, tubes and jars. From ₹4,000 per product. Get a quote.',
  },
  'pharma-brochure-design': {
    from: BROCHURE_PAGE, per: 'page', starting: true, time: '1 week',
    title: 'Pharmaceutical Brochure Design Agency | Coding Media',
    desc: 'Pharmaceutical product brochure design: composition, pack sizes and certifications in one clear format, print file and WhatsApp PDF. From ₹599 per page.',
  },
  'car-service-whatsapp-agent': {
    from: AI, time: '2 weeks',
    title: 'WhatsApp AI Booking Agent for Car Service Centres',
    desc: 'A WhatsApp AI agent that books car service slots, collects car details and sends reminders, on the official WhatsApp Business API. From ₹96,000. Get a quote.',
  },
  'recruitment-screening-agent': {
    from: AI, time: '2 weeks',
    title: 'AI Candidate Screening Agent for Recruitment Agencies',
    desc: 'An AI agent that asks candidates your screening questions on WhatsApp or web and gives recruiters a shortlist to review. From ₹96,000. Get a quote on WhatsApp.',
  },
  'chemical-quotation-agent': {
    from: AI, time: '2 weeks',
    title: 'AI Quotation Assistant for Chemical Distributors',
    desc: 'An AI assistant that reads chemical enquiries, matches grades and pack sizes to your price list and drafts quotes for your team to approve. From ₹96,000.',
  },

  'website-development': {
    from: WEB, time: '1 week',
    title: 'Website Development Company in India | From ₹24,000',
    desc: 'Hire a website development company in India. Mobile-friendly business websites from ₹24,000, delivered from 1 week. Get a free quote on WhatsApp today.',
  },
  'static-website': {
    from: WEB, time: '1 week',
    title: 'Static Website Design Service | From ₹24,000 | Coding Media',
    desc: 'Static website design for small businesses: fast, secure sites of a few pages from ₹24,000, ready from 1 week. Send your page list on WhatsApp for a quote.',
  },
  'website-redesign': {
    from: WEB, time: '1 week',
    title: 'Website Redesign Service in India | From ₹24,000',
    desc: 'Redesign your old or slow website without losing Google rankings. Website redesign from ₹24,000, delivered from 1 week. Share your site on WhatsApp for a quote.',
  },
  'fashion-website': {
    from: WEB, time: '2 weeks',
    title: 'Fashion Website Design Company | From ₹24,000 | Coding Media',
    desc: 'Fashion and clothing website design with size, colour and collection pages. Online stores from ₹24,000, ready from 2 weeks. Get a quote on WhatsApp.',
  },
  'e-commerce-website-design': {
    from: WEB, time: '2 weeks',
    title: 'E-commerce Website Design Company | From ₹24,000',
    desc: 'Start selling online with an e-commerce website: products, cart, payments and shipping set up for you. From ₹24,000, live from 2 weeks. Get a quote on WhatsApp.',
  },
  'graphic-design': {
    from: null, time: '1 week',
    title: 'Graphic Design Company in India | Coding Media',
    desc: 'Hire a graphic design company in India for logos, brochures, social posts, labels and ads. Print-ready files from 1 week. Send your brief for a quote.',
  },
  'label-design': {
    from: null, time: '1 week',
    title: 'Product Label Design Service in India | Coding Media',
    desc: 'Product label design for food, cosmetics, chemicals and more, with print-ready files for your printer. Labels from 1 week. Send product details for a quote.',
  },
  'video-editing': {
    from: null, time: '1 week',
    title: 'Hire a Video Editing Company in India | Coding Media',
    desc: 'Video editing for reels, ads, YouTube and product videos, with captions and music. Edited videos from 1 week. Send a sample clip on WhatsApp for a quote today.',
  },
  'ui-ux-design': {
    from: null, time: '1 week',
    title: 'UI UX Design Company in India | Coding Media',
    desc: 'Hire a UI/UX design company for websites and apps: wireframes, screen designs and developer-ready files. Designs from 1 week. Share your idea for a quote.',
  },
  'logo-design': {
    from: null, time: '1 week',
    title: 'Logo Design Company in India | Coding Media',
    desc: 'Hire a logo design company in India for a custom logo, icon and brand colours, with vector and web files. Logos from 1 week. Send your brief for a quote.',
  },
  'brochure-design': {
    from: BROCHURE_PAGE, per: 'page', starting: true, time: '1 week',
    title: 'Brochure Design Company in India | Coding Media',
    desc: 'Brochure design company for corporate brochures, company profiles and product brochures across India. From ₹599 per page, print file and WhatsApp PDF.',
  },
  // Footer-only landing pages (owner's keyword plan, 4 Dec 2026).
  'industrial-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Industrial Catalog Design for Manufacturers | ₹599/Page',
    desc: 'Industrial catalog design services for manufacturers: machine pages, spec tables and model charts. ₹599 per page, print file and WhatsApp PDF. Get a quote.',
  },
  'electrical-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Electrical Product Catalog Design | ₹599 per Page',
    desc: 'Electrical product catalog design for lighting, cable, switchgear and panel makers: product tables and specifications. ₹599 per page. Get a quote on WhatsApp.',
  },
  // Keyword pages (owner, 17 Dec 2026). Owner, 17 Dec 2026: every rate that was
  // ₹959 is now ₹599, and new design services start from ₹599 (not video).
  'digital-catalog-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Digital Catalog & E-Catalog Design | ₹599 per Page',
    desc: 'Digital product catalog design: interactive PDF e-catalogs with clickable links, made for WhatsApp, phones and flipbook viewers. ₹599 per page. Get a quote.',
  },
  'luxury-catalog-lookbook-design': {
    from: CAT_PAGE, per: 'page', starting: true, time: '1 week',
    title: 'Luxury Catalog and Lookbook Design | From ₹599/Page',
    desc: 'Luxury catalog and lookbook design for jewellery, fashion, furniture and home décor brands: editorial layouts, print file and PDF. From ₹599 per page.',
  },
  // Presentation, pitch deck and magazine design (owner, 17 Dec 2026): from
  // ₹599 per slide or page.
  'ppt-presentation-design': {
    from: CAT_PAGE, per: 'slide', time: '3 days',
    title: 'PPT & Presentation Design Company in India | From ₹599',
    desc: 'PowerPoint presentation design for companies: corporate decks, company profile PPTs and sales presentations in editable PPTX. From ₹599 per slide. Get a quote.',
  },
  'pitch-deck-design': {
    from: CAT_PAGE, per: 'slide', time: '3 days',
    title: 'Pitch Deck Design Agency in India | From ₹599 per Slide',
    desc: 'Investor pitch deck design for startups: problem, market, traction and ask laid out on clear slides, plus redesign of an existing deck. From ₹599 per slide.',
  },
  'magazine-design': {
    from: CAT_PAGE, per: 'page', starting: true, time: '1 week',
    title: 'Magazine Design Services in India | From ₹599 per Page',
    desc: 'Magazine layout design for corporate, B2B, school and college magazines and newsletters: cover, page grid, print file and digital PDF. From ₹599 per page.',
  },
  'mattress-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Mattress Catalog Design Services | ₹599 per Page',
    desc: 'Mattress catalog design for manufacturers and brands: size charts, model comparison pages and layer details. ₹599 per page, print and WhatsApp PDF. Get a quote.',
  },
  'company-profile-design': {
    from: null, time: '1 week',
    title: 'Company Profile Design Services in India | Coding Media',
    desc: 'Company profile design services for manufacturers, exporters and service firms in India. Print-ready file and WhatsApp PDF from 1 week. Ask for a quote.',
  },
  'packaging-design': {
    from: PACK_PRODUCT, per: 'product', time: '1 week',
    title: 'Packaging Design Company for Product Brands | Coding Media',
    desc: 'Packaging design for boxes, cartons, labels and pouches on your printer’s dieline. From ₹4,000 per product, ready from 1 week. Get a free quote.',
  },
  'book-cover-design': {
    from: BOOK_PAGE, per: 'page', starting: true, time: '1 week',
    title: 'Book Cover Design Service in Jaipur for Authors | Coding Media',
    desc: 'Book cover design in Jaipur for authors and publishers: ebook, paperback and hardcover covers for KDP and print. From ₹600 per page. Get a quote.',
  },
  'custom-website': {
    from: WEB, time: '3 weeks',
    title: 'Custom Website Development Company | From ₹24,000',
    desc: 'Custom website development built around how your business works, with no template limits. From ₹24,000, delivered from 3 weeks. Share your needs for a quote.',
  },
  'wordpress-website': {
    from: WEB, time: '1 week',
    title: 'WordPress Website Development | From ₹24,000 | Coding Media',
    desc: 'WordPress website development for businesses: a site you can update yourself, built for speed and SEO. From ₹24,000, live from 1 week. Get a quote on WhatsApp.',
  },
  'hospital-website': {
    from: WEB, time: '2 weeks',
    title: 'Hospital Website Development Company | From ₹24,000',
    desc: 'Hospital and clinic website development with doctor profiles, departments and appointment booking. From ₹24,000, ready from 2 weeks. Get a quote on WhatsApp.',
  },
  'furniture-website': {
    from: WEB, time: '2 weeks',
    title: 'Furniture Website Development | From ₹24,000 | Coding Media',
    desc: 'Furniture website development for makers, showrooms and exporters: catalogs, enquiries or an online store. From ₹24,000, ready from 2 weeks. Get a quote.',
  },
  shopify: {
    from: WEB, time: '2 weeks',
    title: 'Shopify Website Development Agency | From ₹24,000',
    desc: 'Hire a Shopify developer to set up your store: theme, products, payments and shipping. Shopify stores from ₹24,000, live from 2 weeks. Get a quote on WhatsApp.',
  },
  woocommerce: {
    from: WEB, time: '2 weeks',
    title: 'WooCommerce Website Development | From ₹24,000',
    desc: 'WooCommerce development on WordPress: an online store you fully own and control. Stores from ₹24,000, live from 2 weeks. Share your range for a quote.',
  },
  'custom-ecommerce': {
    from: WEB, time: '4 weeks',
    title: 'Custom E-commerce Development Company | From ₹24,000',
    desc: 'Custom e-commerce development for products or processes that ready platforms cannot handle. From ₹24,000, from 4 weeks. Share your requirements for a quote.',
  },
  'catalog-website': {
    from: WEB, time: '2 weeks',
    title: 'Catalog Website Development | From ₹24,000 | Coding Media',
    desc: 'Catalog website for manufacturers and wholesalers: show your range online and collect enquiries, no cart needed. From ₹24,000, ready from 2 weeks. Get a quote.',
  },
  seo: {
    from: 18000, per: 'month', time: '1 week', start: true,
    costLine: 'SEO and GEO plans start from ₹18,000 a month.',
    title: 'SEO and GEO Services in India | From ₹18,000 a Month',
    desc: 'Hire an SEO company in India to rank on Google and show up in AI answers. SEO and GEO plans from ₹18,000 a month, work starts within 1 week. Get a free review.',
  },
  'social-media': {
    from: null, time: '1 week', start: true,
    title: 'Social Media Marketing Agency in India | Coding Media',
    desc: 'Social media marketing agency for Instagram, Facebook and LinkedIn: posts, reels and ads that bring enquiries. Work starts within 1 week. Get a monthly quote.',
  },
  'google-ads': {
    from: null, time: '1 week', start: true,
    title: 'Google Ads Management Agency in India | Coding Media',
    desc: 'Google Ads management for businesses that want calls and enquiries: keywords, ads, tracking and monthly reports. Campaigns start within 1 week. Get a quote.',
  },
  'content-marketing': {
    from: null, time: '1 week', start: true,
    title: 'Content Writing and Marketing Services | Coding Media',
    desc: 'Content writing services for business websites: service pages, blogs and product copy written for buyers and for Google. Work starts within 1 week. Get a quote.',
  },
  'ai-chatbot': {
    from: AI, time: '2 weeks',
    title: 'AI Chatbot Development Company | From ₹96,000',
    desc: 'AI chatbot development for your website, trained on your products and FAQs to answer customers and capture leads. From ₹96,000, live from 2 weeks. Get a quote.',
  },
  'whatsapp-ai-agent': {
    from: AI, time: '2 weeks',
    title: 'WhatsApp AI Agent for Business | From ₹96,000',
    desc: 'A WhatsApp AI agent that replies to customers in seconds, any time of day, on the official WhatsApp Business API. From ₹96,000, live from 2 weeks. Get a quote.',
  },
  'business-automation': {
    from: AI, time: '3 weeks',
    title: 'AI Business Automation Services | From ₹96,000',
    desc: 'AI business automation for repeated office work: data entry, reports, follow-ups and approvals between your apps. From ₹96,000, ready from 3 weeks. Get a quote.',
  },
  'lead-generation-agent': {
    from: AI, time: '2 weeks',
    title: 'Lead Generation AI Agent | From ₹96,000 | Coding Media',
    desc: 'A lead generation AI agent that replies to new enquiries in seconds, qualifies them and sends hot leads to your sales team. From ₹96,000, live from 2 weeks.',
  },
  'website-ui': {
    from: null, time: '1 week',
    title: 'Website UI Design Company in India | Coding Media',
    desc: 'Website UI design: page layouts and screens in your brand style, approved before any code is written. Designs from 1 week. Share your page list for a quote.',
  },
  'app-ui': {
    from: null, time: '2 weeks',
    title: 'Mobile App UI Design Company in India | Coding Media',
    desc: 'Mobile app UI/UX design for Android and iOS: user flows, screens and a clickable prototype for developers. Designs from 2 weeks. Share your idea for a quote.',
  },
  'ux-audit': {
    from: null, time: '1 week',
    title: 'UX Audit Services for Websites and Apps | Coding Media',
    desc: 'A UX audit finds why visitors leave your website or app without buying, with a clear list of fixes in priority order. Report from 1 week. Get a quote.',
  },
  'landing-page': {
    from: null, time: '1 week',
    title: 'Landing Page Design Service for Ads | Coding Media',
    desc: 'Landing page design for Google and Meta ads: one focused page built to turn ad clicks into leads, with forms and WhatsApp. Pages from 1 week. Get a quote today.',
  },
}

// Short labels used on the page and in the schema.
// A fixed page rate (catalogs) reads "₹599 per page"; a starting page rate
// (book design, starting: true) and product rates read "Starts from ...".
export const isFixedPage = (p) => p.per === 'page' && !p.starting
const PER_UNIT = ['product', 'page', 'slide']
export const unitSuffix = (p) => (PER_UNIT.includes(p.per) ? ` per ${p.per}` : p.per ? ` a ${p.per}` : '')
export const priceLabel = (p) =>
  p.from
    ? isFixedPage(p)
      ? `${inr(p.from)} per page`
      : `Starts from ${inr(p.from)}${unitSuffix(p)}`
    : 'Custom quote'
export const timeLabel = (p) => (p.start ? `Work starts within ${p.time}` : `Delivery from ${p.time}`)
