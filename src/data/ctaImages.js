// Real work shown in the closing "Tell us about your project" box on the
// About page and every service page (owner, 4 Dec 2026: no drawn
// placeholder art there). Website shots are live client sites
// (public/projects/websites/); the rest are printed catalogs and
// packaging from our portfolio. Static images, no animation.

const site = (key, name) => ({
  kind: 'site',
  src: `/projects/websites/${key}.webp`,
  alt: `${name} website designed by Coding Media`,
  width: 800,
  height: 500,
})
const mockup = (key, name) => ({
  kind: 'print',
  src: `/portfolio/mockups/${key}.webp`,
  alt: `${name} designed by Coding Media`,
  width: 800,
  height: 533,
})
const pack = (key, name) => ({
  kind: 'print',
  src: `/portfolio/packaging/${key}.webp`,
  alt: `${name} designed by Coding Media`,
  width: 1200,
  height: 800,
})

const SOFT = site('softcomfort', 'Soft Comfort Mattress')
const ADVANCE = site('advanceengineers', 'Advance Engineers')
const ADITYA = site('adityaaem', 'Aditya Enterprises')
const PLOTS = site('jaipurplotsdekho', 'Jaipur Plots Dekho')
const AST = site('astechnology', 'AS Technology')
const TASK = site('taskriders', 'Task Riders')

export const SERVICE_CTA_IMAGES = {
  'website-development': SOFT,
  'static-website': ADVANCE,
  'website-redesign': ADITYA,
  'custom-website': PLOTS,
  'wordpress-website': AST,
  'hospital-website': ADVANCE,
  'furniture-website': SOFT,
  'fashion-website': SOFT,
  'e-commerce-website-design': AST,
  shopify: SOFT,
  woocommerce: AST,
  'custom-ecommerce': PLOTS,
  'catalog-website': AST,
  seo: PLOTS,
  'social-media': TASK,
  'google-ads': TASK,
  'content-marketing': ADITYA,
  'video-editing': TASK,
  'ai-chatbot': SOFT,
  'whatsapp-ai-agent': TASK,
  'business-automation': PLOTS,
  'lead-generation-agent': ADVANCE,
  'ui-ux-design': PLOTS,
  'website-ui': SOFT,
  'app-ui': TASK,
  'ux-audit': ADITYA,
  'landing-page': ADVANCE,
  'graphic-design': mockup('ag-light-catalogue', 'AG Light LED lighting catalog'),
  'brochure-design': mockup('helium-foils', 'Helium Foils pharma packaging brochure'),
  'book-cover-design': mockup('nakhtal-living', 'Nakhtal Living catalog cover'),
  'packaging-design': pack('cleome-skincare-gift-box-packaging', 'Cleome skincare gift box packaging'),
  'industrial-catalogue-design': mockup('microtek-transformers', 'Microtek Transformers brochure'),
  'electrical-catalogue-design': mockup('ag-light-catalogue', 'AG Light LED lighting catalog'),
  'mattress-catalogue-design': mockup('nakhtal-living', 'Nakhtal Living catalog'),
  'ppt-presentation-design': mockup('seizo', 'Seizo company profile'),
  'pitch-deck-design': mockup('intellibyte', 'Intellibyte company profile'),
  'magazine-design': mockup('robotek-science', 'Robotek Science brochure'),
  'digital-catalog-design': mockup('ag-light-catalogue', 'AG Light LED lighting catalog'),
  'luxury-catalog-lookbook-design': mockup('nakhtal-living', 'Nakhtal Living catalog'),
  'company-profile-design': mockup('intellibyte', 'Intellibyte company profile'),
  'label-design': pack('one-mint-mouth-freshener-sachets', 'One Mint mouth freshener sachet labels'),
  // Industry pages (6 Dec 2026)
  'real-estate-website': PLOTS,
  'restaurant-website': SOFT,
  'school-website': ADVANCE,
  'hotel-website': TASK,
  'diagnostic-lab-website': ADVANCE,
  'jewellery-ecommerce-website': AST,
  'dental-social-media': TASK,
  'coaching-social-media': ADVANCE,
  'car-dealer-facebook-ads': TASK,
  'furniture-catalog-design': mockup('nakhtal-home-office', 'Nakhtal Furniture Home and Office catalog'),
  'lighting-catalog-design': mockup('ag-light-catalogue', 'AG Light LED lighting catalog'),
  'textile-catalog-design': mockup('breathable', 'Maral Overseas Breathable fabric catalog'),
  'tile-sanitaryware-catalog-design': mockup('adarsh-udyog', 'Adarsh Udyog facade panel catalog'),
  'handicraft-export-catalog-design': mockup('tri6', 'Tri6 bath rug catalog'),
  'cosmetics-packaging-design': pack('earth-shine-nano-plastia-bottles-on-podium', 'Earth Shine hair treatment bottles'),
  'pharma-brochure-design': mockup('helium-foils', 'Helium Foils pharma packaging brochure'),
  'car-service-whatsapp-agent': SOFT,
  'recruitment-screening-agent': PLOTS,
  'chemical-quotation-agent': ADITYA,
  // Morbi location pages (10 Dec 2026).
  'morbi-catalog-design': mockup('adarsh-udyog', 'Adarsh Udyog facade panel catalog'),
  'morbi-website-development': AST,
  'morbi-brochure-design': mockup('helium-foils', 'Helium Foils pharma packaging brochure'),
  'morbi-digital-marketing': PLOTS,
  'morbi-packaging-design': pack('cleome-skincare-gift-box-packaging', 'Cleome skincare gift box packaging'),
  // Kishangarh location pages (10 Dec 2026).
  'kishangarh-catalog-design': mockup('adarsh-udyog', 'Adarsh Udyog facade panel catalog'),
  'kishangarh-website-development': ADITYA,
  'kishangarh-brochure-design': mockup('seizo', 'Seizo Technology Solutions company profile'),
  'kishangarh-digital-marketing': PLOTS,
  'kishangarh-packaging-design': pack('cleome-skincare-gift-box-packaging', 'Cleome skincare gift box packaging'),
}

export const ABOUT_CTA_IMAGE = mockup('ag-light-catalogue', 'AG Light LED lighting catalog')

export const ctaImageFor = (id) => SERVICE_CTA_IMAGES[id] || SOFT
