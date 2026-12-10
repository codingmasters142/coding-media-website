import { ROUTES } from './site'
import { servicePath } from './services/nav'

// Homepage services, in the order the user asked for: AI Agent Development
// first, then Graphic Design, Website Development and the rest. Each
// sub-service chip links to its own page (at most four per card).
export const SERVICES = [
  {
    id: 'ai-agents',
    icon: 'Robot',
    title: 'AI Agent Development',
    summary:
      'AI chatbots and WhatsApp agents that answer customer questions, collect enquiries and handle repeated office tasks.',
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
      'Logos, catalogs, brochures, packaging and book covers in one brand style, as print-ready files and WhatsApp PDFs.',
    links: [
      { label: 'Catalog design', to: servicePath('catalog-design') },
      { label: 'Brochure design', to: servicePath('brochure-design') },
      { label: 'Packaging design', to: servicePath('packaging-design') },
      { label: 'Book design', to: ROUTES.bookCoverDesign },
      { label: 'Logo design', to: servicePath('logo-design') },
    ],
  },
  {
    id: 'website-development',
    icon: 'Code',
    title: 'Website and E-commerce Development',
    summary:
      'Business websites and online stores on WordPress, Shopify or custom code, built so visitors enquire or buy.',
    links: [
      { label: 'WordPress websites', to: ROUTES.wordpressWebsites },
      { label: 'Custom websites', to: servicePath('custom-website') },
      { label: 'Shopify', to: servicePath('shopify') },
      { label: 'WooCommerce', to: servicePath('woocommerce') },
    ],
  },
  {
    id: 'business-software',
    icon: 'Database',
    title: 'Business Software and CRM',
    summary:
      'Custom ERP, CRM and management systems for hospitals, restaurants, hotels, factories and schools, built around how you work.',
    links: [
      { label: 'Hospital management', to: servicePath('hospital-management-software') },
      { label: 'Restaurant POS', to: servicePath('restaurant-pos-software') },
      { label: 'ERP software', to: servicePath('erp-software-development') },
      { label: 'Custom CRM', to: servicePath('custom-crm-development') },
    ],
  },
  {
    id: 'digital-marketing',
    icon: 'Megaphone',
    title: 'Digital Marketing and SEO',
    summary:
      'SEO, GEO (showing up in ChatGPT and Google AI answers), social media and Google Ads, with a report every month.',
    links: [
      { label: 'SEO', to: servicePath('seo') },
      { label: 'Social media marketing', to: servicePath('social-media') },
      { label: 'Google Ads', to: servicePath('google-ads') },
      { label: 'Content marketing', to: servicePath('content-marketing') },
    ],
  },
  {
    id: 'ui-ux',
    icon: 'Layout',
    title: 'UI/UX Design',
    summary: 'Wireframes and screen designs for websites and apps, approved by you before any code is written.',
    links: [
      { label: 'Website UI design', to: servicePath('website-ui') },
      { label: 'App UI design', to: servicePath('app-ui') },
      { label: 'UX audit', to: servicePath('ux-audit') },
      { label: 'Landing page design', to: servicePath('landing-page') },
    ],
  },
]
