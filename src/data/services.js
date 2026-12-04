import { ROUTES } from './site'
import { servicePath } from './services/index'

// Homepage services, in the order the user asked for: AI Agent Development
// first, then Graphic Design, Website Development and the rest. Each
// sub-service chip links to its own page (at most four per card).
export const SERVICES = [
  {
    id: 'ai-agents',
    icon: 'Robot',
    title: 'AI Agent Development',
    summary:
      'AI chatbots and WhatsApp agents that answer customer questions, collect enquiries and handle repeated office tasks. From ₹80,000, live from 2 weeks.',
    more: ROUTES.contact,
    moreLabel: 'Talk to us',
    links: [
      { label: 'AI chatbot', to: servicePath('ai-chatbot') },
      { label: 'WhatsApp AI agent', to: servicePath('whatsapp-ai-agent') },
      { label: 'Business automation', to: servicePath('business-automation') },
      { label: 'Lead generation agent', to: servicePath('lead-generation-agent') },
    ],
  },
  {
    id: 'graphic-design',
    icon: 'PaintBrush',
    title: 'Graphic Design',
    summary:
      'Catalogs, brochures, packaging and book covers in one brand style, as print-ready files and WhatsApp PDFs. Catalog design from ₹799.',
    links: [
      { label: 'Catalog design', to: servicePath('catalog-design') },
      { label: 'Brochure design', to: servicePath('brochure-design') },
      { label: 'Packaging design', to: servicePath('packaging-design') },
      { label: 'Book design', to: ROUTES.bookCoverDesign },
    ],
  },
  {
    id: 'website-development',
    icon: 'Code',
    title: 'Website Development',
    summary:
      'Fast, mobile-friendly business websites on WordPress or custom code, built so visitors call or enquire. From ₹20,000, ready from 1 week.',
    links: [
      { label: 'WordPress websites', to: ROUTES.wordpressWebsites },
      { label: 'Hospital websites', to: ROUTES.hospitalWebsites },
      { label: 'Furniture websites', to: ROUTES.furnitureWebsites },
      { label: 'Custom websites', to: servicePath('custom-website') },
    ],
  },
  {
    id: 'digital-marketing',
    icon: 'Megaphone',
    title: 'Digital Marketing and SEO',
    summary:
      'SEO, GEO (showing up in ChatGPT and Google AI answers), social media and Google Ads, with a report every month. SEO and GEO from ₹15,000 a month.',
    links: [
      { label: 'SEO', to: servicePath('seo') },
      { label: 'Social media marketing', to: servicePath('social-media') },
      { label: 'Google Ads', to: servicePath('google-ads') },
      { label: 'Content marketing', to: servicePath('content-marketing') },
    ],
  },
  {
    id: 'ecommerce',
    icon: 'ShoppingCart',
    title: 'E-commerce Website Development',
    summary:
      'Shopify, WooCommerce or custom online stores with payments and an admin panel you run yourself. From ₹20,000, live from 2 weeks.',
    links: [
      { label: 'Shopify', to: servicePath('shopify') },
      { label: 'WooCommerce', to: servicePath('woocommerce') },
      { label: 'Custom store', to: servicePath('custom-ecommerce') },
      { label: 'Catalog website', to: servicePath('catalog-website') },
    ],
  },
  {
    id: 'ui-ux',
    icon: 'Layout',
    title: 'UI/UX Design',
    summary: 'Wireframes and screen designs for websites and apps, approved by you before any code is written. Custom quote.',
    links: [
      { label: 'Website UI design', to: servicePath('website-ui') },
      { label: 'App UI design', to: servicePath('app-ui') },
      { label: 'UX audit', to: servicePath('ux-audit') },
      { label: 'Landing page design', to: servicePath('landing-page') },
    ],
  },
]
