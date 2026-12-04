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
  'catalog-website': h('catalog-website', 'Sample product catalogue website for brass fittings with filters, model numbers and a download PDF catalogue button'),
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
  'graphic-design': h('graphic-design', 'AG Light LED lighting catalogue designed by Coding Media: printed covers', { lottie: 'design', width: 656, height: 524 }),
  'brochure-design': h('brochure-design', 'Helium Foils pharma packaging brochure designed by Coding Media: printed brochure covers', { width: 656, height: 524 }),
  'packaging-design': h('packaging-design', 'Cleome skincare packaging designed by Coding Media: green gift box with matching bottle, tube and jar', { width: 992, height: 793 }),
  'label-design': h('label-design', 'One Mint mouth freshener sachets with label design by Coding Media', { lottie: 'design' }),
  'video-editing': h('video-editing', 'Video editing timeline on a laptop with captions and audio, next to a phone playing the finished reel'),
}

// Footer-only keyword pages (4 Dec 2026): real client work, cropped to 5:4
// from the case study covers and the owner's mockups (see docs/ASSET_SOURCES.md).
HERO_VISUALS['industrial-catalogue-design'] = h('industrial-catalogue-design', 'AS Technology jewellery machinery catalogue designed by Coding Media: cover between two machine pages')
HERO_VISUALS['electrical-catalogue-design'] = h('electrical-catalogue-design', 'AG Light LED lighting catalogue designed by Coding Media: printed catalogue covers', { width: 666, height: 533 })
HERO_VISUALS['mattress-catalogue-design'] = h('mattress-catalogue-design', 'Soft Comfort mattress brochure covers designed by Coding Media', { width: 600, height: 480 })
HERO_VISUALS['company-profile-design'] = h('company-profile-design', 'Intellibyte Digital Systems company profile designed by Coding Media: printed covers', { width: 666, height: 533 })

export const LOTTIE_FOR_GROUP = {
  design: 'design',
  web: 'web',
  ecommerce: 'ecommerce',
  marketing: 'marketing',
  ai: 'ai',
  uiux: 'uiux',
}

export function heroVisualFor(s) {
  const v = HERO_VISUALS[s.id]
  if (!v) return null
  const lottie = v.lottie || (s.id === 'video-editing' ? 'video' : LOTTIE_FOR_GROUP[s.group] || 'design')
  return { ...v, lottie }
}
