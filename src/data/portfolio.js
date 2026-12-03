// Portfolio page (/portfolio/): one block per kind of work.
// Catalogue and brochure cards are real client projects and open their case study.
// Logo cards show client brands we work with (not claimed as our logo designs).
// Website and AI agent cards are drawn sample layouts (PortfolioMock) until real
// screenshots are supplied; they open the matching service page.
import { PROJECTS } from './projects'
import { CLIENTS } from './clients'
import { ROUTES } from './site'

// Single cover page of each project, from public/projects/<folder>/page-01-cover.webp.
const coverOf = (p) => p.cover.src.replace('/cover.webp', '/page-01-cover.webp')

const PROJECT_ORDER = [
  'led-lighting-catalogue-design',
  'jewellery-machinery-catalogue-design',
  'pharma-packaging-brochure-design',
  'steel-fabrication-catalogue-design',
  'facade-panel-catalogue-design',
  'textile-fabric-catalogue-design',
  'bath-rug-catalogue-design',
]

const projectCards = PROJECT_ORDER.map((slug) => PROJECTS.find((p) => p.slug === slug))
  .filter(Boolean)
  .map((p) => ({
    key: p.slug,
    name: p.client === 'Maral Overseas Limited' ? 'Maral Overseas' : p.client,
    type: p.category,
    to: ROUTES.caseStudy(p.slug),
    image: { src: coverOf(p), alt: `${p.client} ${p.category.toLowerCase()}: cover page`, width: 900, height: 1273 },
  }))

const LOGO_PICK = [
  'AG Light',
  'AS Technology',
  'Helium Foils',
  'Maral Overseas Limited',
  'Adarsh Udyog',
  'Nakhtal Furniture',
  'Soft Comfort Mattress',
  'Robotek Science',
]

const logoCards = LOGO_PICK.map((name) => CLIENTS.find((c) => c.name === name))
  .filter(Boolean)
  .map((c) => ({
    key: c.name,
    name: c.name === 'Maral Overseas Limited' ? 'Maral Overseas' : c.name,
    type: 'Client brand',
    to: '/graphic-design-service/',
    image: { src: c.logo, alt: `${c.name} logo`, width: c.width, height: c.height },
  }))

const mock = (key, kind, tone, label, name, to) => ({
  key,
  name,
  type: 'Sample layout',
  to,
  mock: { kind, tone, label, alt: `${name}: sample layout` },
})

export const PORTFOLIO_GROUPS = [
  {
    id: 'catalogues',
    icon: 'BookOpen',
    jump: 'Catalogues & brochures',
    title: ['Catalogue, Brochure &', 'Packaging Design'],
    sub: 'Selected catalogues and brochures for lighting, machinery, packaging, steel, facades and textiles.',
    shape: 'cover',
    items: projectCards,
    more: { to: '/case-studies/', label: 'View all case studies' },
  },
  {
    id: 'logos',
    icon: 'PaintBrush',
    jump: 'Logos & branding',
    title: ['Logo &', 'Brand Design'],
    sub: 'Brands we design catalogues, brochures and websites for.',
    shape: 'logo',
    items: logoCards,
    more: { to: '/graphic-design-service/', label: 'Explore graphic design' },
  },
  {
    id: 'websites',
    icon: 'Browser',
    jump: 'Websites',
    title: ['Website', 'Design & Development'],
    sub: 'The kinds of websites we build, shown as sample layouts.',
    shape: 'screen',
    items: [
      mock('hospital', 'browser', '#0b84c6', 'Care you can trust', 'Hospital website', ROUTES.hospitalWebsites),
      mock('furniture', 'shop', '#f08a24', 'Living room sets', 'Furniture website', ROUTES.furnitureWebsites),
      mock('business', 'browser', '#1f9d6b', 'Built for business', 'Business website', ROUTES.wordpressWebsites),
      mock('store', 'shop', '#0b84c6', 'New arrivals', 'Online store', '/e-commerce-website-design/'),
    ],
    more: { to: '/website-development-services/', label: 'Explore website development' },
  },
  {
    id: 'ai-agents',
    icon: 'Robot',
    jump: 'AI agents',
    title: ['AI Agent', 'Development'],
    sub: 'Chatbots and automations that answer customers and collect leads, shown as sample layouts.',
    shape: 'screen',
    items: [
      mock('chatbot', 'chat', '#0b84c6', 'Website chatbot', 'AI chatbot', '/ai-chatbot-development-service/'),
      mock('whatsapp', 'chat', '#1f9d6b', 'WhatsApp agent', 'WhatsApp AI agent', '/whatsapp-ai-agent-service/'),
      mock('leads', 'chat', '#f08a24', 'Lead capture', 'Lead generation agent', '/lead-generation-ai-agent-service/'),
      mock('automation', 'flow', '#0b84c6', 'Order follow-up', 'Business automation', '/business-automation-service/'),
    ],
    more: { to: '/ai-chatbot-development-service/', label: 'Explore AI agents' },
  },
]
