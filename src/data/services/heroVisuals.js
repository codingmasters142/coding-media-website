// Hero pictures for the service pages (src/pages/ServiceDetailPage.jsx).
// Images live in public/brand/service-heroes/<id>.webp (1120x896, smaller
// where the owner's source photo is smaller) and <id>-640.webp. Where and how each picture was made, and its
// licence, is listed in docs/ASSET_SOURCES.md. Pages without an entry keep
// the drawn card (HeroArt).
//
// lottie: which small animation (src/assets/lottie/<name>.json) plays in the
// corner of the picture. Defaults to the page's group.

const h = (id, alt, extra = {}) => ({
  src: `/brand/service-heroes/${id}.webp`,
  srcSmall: `/brand/service-heroes/${id}-640.webp`,
  width: 1120,
  height: 896,
  alt,
  ...extra,
})

export const HERO_VISUALS = {
  'website-development': h('website-development', 'Sample business website shown on a laptop, tablet and phone, with service cards, an enquiry form and a WhatsApp button'),
  'static-website': h('static-website', 'Laptop showing a simple five-page business website, with page cards and a fast-loading badge'),
  'website-redesign': h('website-redesign', 'Before and after: an old cluttered website next to its clean redesigned version'),
  'custom-website': h('custom-website', 'Laptop showing a custom-built website, with code, layout blocks, a speed gauge and a security lock around it'),
  'wordpress-website': h('wordpress-website', 'Laptop showing a website editor dashboard with page blocks, next to a phone with the published site'),
  'hospital-website': h('hospital-website', 'Sample hospital website on a laptop and phone, with department cards and an appointment booking calendar'),
  'furniture-website': h('furniture-website', 'Sample furniture website on a laptop and phone, showing sofa, dining and bedroom categories and a quote button'),
  'fashion-website': h('fashion-website', 'Sample ethnic fashion store on a laptop and phone, with kurtas and sarees, a size picker and an add to bag button'),
  'e-commerce-website-design': h('e-commerce-website-design', 'Laptop showing an online store home page, with a cart, payment card, delivery truck and parcel around it'),
  shopify: h('shopify', 'Sample skincare online store on a laptop and phone, with rupee prices, add to cart buttons and an order placed card'),
  woocommerce: h('woocommerce', 'Sample online store for Jaipur blue pottery on a laptop, with a phone checkout showing UPI and card payment'),
  'custom-ecommerce': h('custom-ecommerce', 'Online store admin dashboard with sales in rupees, orders, stock and a bulk pricing rule'),
  'catalog-website': h('catalog-website', 'Sample product catalog website for brass fittings with filters, model numbers and a download PDF catalog button'),
  seo: h('seo', 'Laptop showing a top search result next to an organic traffic graph and a map listing card'),
  'social-media': h('social-media', "Phone showing a bakery's social media feed with likes, comments, a content plan and an engagement graph"),
  'google-ads': h('google-ads', 'Paid search campaign dashboard with clicks, cost per lead in rupees and conversions, next to a target and a new lead call'),
  'content-marketing': h('content-marketing', 'Laptop showing a blog article with headings and FAQs, next to a content calendar for blog, video and email'),
  'ai-chatbot': h('ai-chatbot', 'Laptop showing a website with an AI chatbot answering a visitor and offering to book a call'),
  'whatsapp-ai-agent': h('whatsapp-ai-agent', 'Phone showing a WhatsApp AI agent answering a customer about price and delivery, with an order confirmed card'),
  'business-automation': h('business-automation', 'Workflow diagram: a new enquiry goes through an AI step to a spreadsheet, an invoice and a message'),
  'lead-generation-agent': h('lead-generation-agent', 'Tablet showing a lead dashboard with hot, follow-up and new leads, next to a lead funnel'),
  'ui-ux-design': h('ui-ux-design', 'Design workspace with wireframes turning into finished app screens, a colour palette, type and button components'),
  'website-ui': h('website-ui', 'Website home page design split into its grid, wireframe and colour layers, with spacing guides'),
  'ux-audit': h('ux-audit', 'Laptop showing a website with a heatmap and numbered issues, next to a UX audit report checklist'),
  'landing-page': h('landing-page', 'Landing page design with a headline, enquiry form and call to action, shown on a large card and a phone'),
  'book-cover-design': h('book-cover-design', "Sample book covers: a thriller, a self-help title and a children's picture book in print, with an e-book version on a tablet"),
  'graphic-design': h('graphic-design', 'AG Light LED lighting catalog designed by Coding Media: printed covers', { lottie: 'design', width: 656, height: 524 }),
  'brochure-design': h('brochure-design', 'Helium Foils pharma packaging brochure designed by Coding Media: printed brochure covers', { width: 656, height: 524 }),
  'packaging-design': h('packaging-design', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', { width: 992, height: 793 }),
  'label-design': h('label-design', 'One Mint mouth freshener sachets with label design by Coding Media', { lottie: 'design' }),
  'video-editing': h('video-editing', 'Video editing timeline on a laptop with captions and audio, next to a phone playing the finished reel'),
}

// Footer-only keyword pages (4 Dec 2026): real client work, cropped to 5:4
// from the case study covers and the owner's mockups (see docs/ASSET_SOURCES.md).
HERO_VISUALS['industrial-catalogue-design'] = h('industrial-catalogue-design', 'AS Technology jewellery machinery catalog designed by Coding Media: cover between two machine pages')
HERO_VISUALS['electrical-catalogue-design'] = h('electrical-catalogue-design', 'AG Light LED lighting catalog designed by Coding Media: printed catalog covers', { width: 666, height: 533 })
// The Soft Comfort brochure picture was too low-resolution (600x480, blurry), so
// this page shows the sharp Nakhtal home furniture catalog instead (7 Dec 2026).
HERO_VISUALS['mattress-catalogue-design'] = h('furniture-catalog-design', 'Nakhtal Furniture The Living Collection catalog designed by Coding Media: printed covers with a sofa set', { width: 666, height: 533 })
HERO_VISUALS['ppt-presentation-design'] = h('ppt-presentation-design', 'Seizo Technology Solutions company profile designed by Coding Media: printed cover and contents page', { width: 800, height: 533 })
HERO_VISUALS['pitch-deck-design'] = h('pitch-deck-design', 'Intellibyte Digital Systems company profile designed by Coding Media for an AI public safety startup', { width: 800, height: 533 })
HERO_VISUALS['magazine-design'] = h('magazine-design', 'Robotek Science brochure designed by Coding Media for STEM, robotics and coding programs: printed covers', { width: 800, height: 533 })
HERO_VISUALS['digital-catalog-design'] = h('lighting-catalog-design', 'AG Light LED lighting catalog designed by Coding Media: printed cover next to the Hanging Light Series spread')
HERO_VISUALS['luxury-catalog-lookbook-design'] = h('furniture-catalog-design', 'Nakhtal Furniture The Living Collection catalog designed by Coding Media: printed covers with a sofa set', { width: 666, height: 533 })
HERO_VISUALS['company-profile-design'] = h('company-profile-design', 'Intellibyte Digital Systems company profile designed by Coding Media: printed covers', { width: 666, height: 533 })

// Industry pages (6 Dec 2026): pictures made from our own client work, or the
// parent service's sample picture where no client work fits (see docs/ASSET_SOURCES.md).
Object.assign(HERO_VISUALS, {
  // Business software (6 Dec 2026): sample illustrations until real project screens exist.
  'hospital-management-software': h('hospital-management-software', 'Sample hospital patient portal with departments and an appointment calendar, shown on a laptop and phone', { lottie: 'web' }),
  'restaurant-pos-software': h('restaurant-pos-software', 'Sample business dashboard with orders, stock and payments, shown on a laptop', { lottie: 'web' }),
  'hotel-management-software': h('hotel-management-software', 'Sample web application on a laptop, with layout blocks, a speed gauge and a security lock', { lottie: 'web' }),
  'hrms-payroll-software': h('hrms-payroll-software', 'Sample people list and summary dashboard on a tablet', { lottie: 'web' }),
  'real-estate-crm': h('real-estate-crm', 'Sample lead list and sales funnel dashboard on a tablet', { lottie: 'web' }),
  'erp-software-development': h('erp-software-development', 'Sample business dashboard with orders, stock, warehouse and payments, shown on a laptop', { lottie: 'web' }),
  'custom-crm-development': h('custom-crm-development', 'Sample lead list and sales funnel dashboard on a tablet', { lottie: 'web' }),
  'event-management-software': h('event-management-software', 'Sample automated workflow: new enquiry, processing, spreadsheet update, invoice and message', { lottie: 'web' }),
  'manufacturing-management-software': h('manufacturing-management-software', 'Sample business dashboard with orders, stock, warehouse and payments, shown on a laptop', { lottie: 'web' }),
  'school-management-software': h('school-management-software', 'Sample web application on a laptop, with layout blocks, a speed gauge and a security lock', { lottie: 'web' }),
  // Real work instead of the drawn card (owner, 6 Dec 2026: no skeleton pictures).
  'app-ui': h('app-ui', 'Four live client websites built by Coding Media, shown in browser frames'),
  'logo-design': h('logo-design', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', { width: 1120, height: 747 }),
  'real-estate-website': h('real-estate-website', 'Jaipur Plots Dekho plot listing website built by Coding Media, with search by village, road or area'),
  'restaurant-website': h('restaurant-website', 'Four live client websites built by Coding Media, shown in browser frames'),
  'school-website': h('school-website', 'Four live client websites built by Coding Media, shown in browser frames'),
  'hotel-website': h('hotel-website', 'Four live client websites built by Coding Media, shown in browser frames'),
  'diagnostic-lab-website': h('diagnostic-lab-website', 'Sample healthcare website on a laptop and phone, with department cards and an appointment booking calendar'),
  'jewellery-ecommerce-website': h('jewellery-ecommerce-website', 'Sample online store home page on a laptop, with a cart, payment card and delivery icons'),
  'dental-social-media': h('dental-social-media', 'Sample social media feed on a phone with likes, comments, a content plan and an engagement graph'),
  'coaching-social-media': h('coaching-social-media', 'Sample social media feed on a phone with likes, comments, a content plan and an engagement graph'),
  'car-dealer-facebook-ads': h('car-dealer-facebook-ads', 'Sample ad campaign dashboard with clicks, cost per lead in rupees and new lead alerts'),
  'furniture-catalog-design': h('furniture-catalog-design', 'Nakhtal Furniture The Living Collection catalog designed by Coding Media: printed covers with a sofa set', { width: 666, height: 533 }),
  'lighting-catalog-design': h('lighting-catalog-design', 'AG Light LED lighting catalog designed by Coding Media: printed cover next to the Hanging Light Series spread'),
  'textile-catalog-design': h('textile-catalog-design', 'Maral Overseas Breathable fabric catalog designed by Coding Media: printed cover next to a fabric page'),
  'tile-sanitaryware-catalog-design': h('tile-sanitaryware-catalog-design', 'Adarsh Udyog facade panel catalog designed by Coding Media: printed covers', { width: 666, height: 533 }),
  'handicraft-export-catalog-design': h('handicraft-export-catalog-design', 'Tri6 bath rug catalog designed by Coding Media: printed landscape covers', { width: 666, height: 533 }),
  'cosmetics-packaging-design': h('cosmetics-packaging-design', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', { width: 1000, height: 800 }),
  'pharma-brochure-design': h('pharma-brochure-design', 'Helium Foils pharma packaging brochure designed by Coding Media: printed cover next to product pages'),
  'car-service-whatsapp-agent': h('car-service-whatsapp-agent', 'Sample WhatsApp chat on a phone where an AI agent answers a customer and confirms a booking'),
  'recruitment-screening-agent': h('recruitment-screening-agent', 'Sample workflow diagram: a new message goes through an AI step to a spreadsheet and a reply'),
  'chemical-quotation-agent': h('chemical-quotation-agent', 'Sample workflow diagram: a new enquiry goes through an AI step to a spreadsheet, a quote and a message'),
})

export const LOTTIE_FOR_GROUP = {
  design: 'design',
  web: 'web',
  ecommerce: 'ecommerce',
  marketing: 'marketing',
  ai: 'ai',
  uiux: 'uiux',
}

// Morbi location pages (10 Dec 2026) reuse the picture of their main service.
Object.entries({
  'morbi-catalog-design': 'tile-sanitaryware-catalog-design',
  'morbi-website-development': 'website-development',
  'morbi-brochure-design': 'brochure-design',
  'morbi-digital-marketing': 'seo',
  'morbi-packaging-design': 'packaging-design',
  // Kishangarh location pages (10 Dec 2026).
  'kishangarh-catalog-design': 'tile-sanitaryware-catalog-design',
  'kishangarh-website-development': 'website-development',
  'kishangarh-brochure-design': 'brochure-design',
  'kishangarh-digital-marketing': 'seo',
  'kishangarh-packaging-design': 'packaging-design',
}).forEach(([id, from]) => { HERO_VISUALS[id] = HERO_VISUALS[from] })

export function heroVisualFor(s) {
  const v = HERO_VISUALS[s.id]
  if (!v) return null
  const lottie = v.lottie || (s.id === 'video-editing' ? 'video' : LOTTIE_FOR_GROUP[s.group] || 'design')
  return { ...v, lottie }
}
