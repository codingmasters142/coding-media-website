// Starting prices, delivery times and buyer-intent meta tags for the service
// pages (owner's request, 4 Dec 2026). Merged into each service in index.js.
//
// - from: starting price in INR as given by the owner. null = no price given,
//   the page asks for a quote instead. Never invent a price here.
//     Catalog design ₹959, websites ₹24,000, SEO and GEO ₹18,000 a month,
//     AI agents ₹96,000.
// - per: 'month' for monthly plans.
// - time: shortest delivery time for a simple project ("from 1 week").
//   start: true means it is when the monthly work starts, not a delivery date.
//   Times are estimates built from the owner's "1 week", to be confirmed.
// - title / desc: meta title (up to 60 characters) and description
//   (140 to 160) written around what buyers ready to hire search for.

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`

const WEB = 24000
const AI = 96000
// Catalogue design is priced per page (same rate as CATALOG_PRICE in
// src/data/catalogDesign.js). The three catalogue landing pages use it.
const CAT_PAGE = 959

export const SERVICE_PRICING = {
  'website-development': {
    from: WEB, time: '1 week',
    title: 'Website Development Company in Jaipur | From ₹24,000',
    desc: 'Hire a website development company in Jaipur. Mobile-friendly business websites from ₹24,000, delivered from 1 week. Get a free quote on WhatsApp today.',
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
    title: 'Graphic Design Company in Jaipur | Coding Media',
    desc: 'Hire a graphic design company in Jaipur for logos, brochures, social posts, labels and ads. Print-ready files from 1 week. Send your brief for a quote.',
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
    title: 'Logo Design Company in Jaipur, India | Coding Media',
    desc: 'Hire a logo design company in Jaipur for a custom logo, icon and brand colours, with vector and web files. Logos from 1 week. Send your brief for a quote.',
  },
  'brochure-design': {
    from: null, time: '1 week',
    title: 'Brochure Design Company in India | Coding Media',
    desc: 'Brochure design company for corporate brochures, company profiles and product brochures across India. Print file and WhatsApp PDF from 1 week. Get a quote.',
  },
  // Footer-only landing pages (owner's keyword plan, 4 Dec 2026).
  'industrial-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Industrial Catalogue Design for Manufacturers | ₹959/Page',
    desc: 'Industrial catalogue design services for manufacturers: machine pages, spec tables and model charts. ₹959 per page, print file and WhatsApp PDF. Get a quote.',
  },
  'electrical-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Electrical Product Catalogue Design | ₹959 per Page',
    desc: 'Electrical product catalogue design for lighting, cable, switchgear and panel makers: product tables and specifications. ₹959 per page. Get a quote on WhatsApp.',
  },
  'mattress-catalogue-design': {
    from: CAT_PAGE, per: 'page', time: '1 week',
    title: 'Mattress Catalogue Design Services | ₹959 per Page',
    desc: 'Mattress catalogue design for manufacturers and brands: size charts, model comparison pages and layer details. ₹959 per page, print and WhatsApp PDF. Get a quote.',
  },
  'company-profile-design': {
    from: null, time: '1 week',
    title: 'Company Profile Design Services in India | Coding Media',
    desc: 'Company profile design services for manufacturers, exporters and service firms in India. Print-ready file and WhatsApp PDF from 1 week. Send your details for a quote.',
  },
  'packaging-design': {
    from: null, time: '1 week',
    title: 'Packaging Design Company for Product Brands | Coding Media',
    desc: 'Packaging design for boxes, cartons, labels and pouches, set up on your printer’s dieline. Designs from 1 week. Send product details for a quote.',
  },
  'book-cover-design': {
    from: null, time: '1 week',
    title: 'Book Cover Design Service for Authors | Coding Media',
    desc: 'Book cover design for authors and publishers: ebook, paperback and hardcover covers sized for Amazon KDP and print. Covers from 1 week. Get a quote on WhatsApp.',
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
    title: 'SEO and GEO Services in Jaipur | From ₹18,000 a Month',
    desc: 'Hire an SEO company in Jaipur to rank on Google and show up in AI answers. SEO and GEO plans from ₹18,000 a month, work starts within 1 week. Get a free review.',
  },
  'social-media': {
    from: null, time: '1 week', start: true,
    title: 'Social Media Marketing Agency in Jaipur | Coding Media',
    desc: 'Social media marketing agency for Instagram, Facebook and LinkedIn: posts, reels and ads that bring enquiries. Work starts within 1 week. Get a monthly quote.',
  },
  'google-ads': {
    from: null, time: '1 week', start: true,
    title: 'Google Ads Management Agency in Jaipur | Coding Media',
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
export const priceLabel = (p) =>
  p.from ? (p.per === 'page' ? `${inr(p.from)} per page` : `Starts from ${inr(p.from)}${p.per ? ` a ${p.per}` : ''}`) : 'Custom quote'
export const timeLabel = (p) => (p.start ? `Work starts within ${p.time}` : `Delivery from ${p.time}`)
