// Portfolio page (/portfolio/): one block per kind of work.
// Catalogue and brochure cards are real client projects and open their case study.
// Logo cards show client brands we work with (not claimed as our logo designs).
// Website cards are screenshots of live client sites (public/projects/websites/,
// 1366px desktop view, top of the home page) and open the live site in a new tab.
// AI agent cards are drawn sample layouts (PortfolioMock) until real screenshots
// are supplied; they open the matching service page.
import { PROJECTS } from './projects'
import { CLIENTS } from './clients'
import { ROUTES } from './site'
import { MOCKUPS } from './mockups'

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

// Live client websites. Screenshots captured 4 Dec 2026 (Jaipur Plots Dekho and Advance Engineers
// cropped from the owner's own browser captures the same day); recapture when a site changes.
const site = (key, name, type, url) => ({
  key,
  name,
  type,
  href: url,
  domain: new URL(url).hostname.replace(/^www\./, ''),
  image: { src: `/projects/websites/${key}.webp`, alt: `${name} website home page`, width: 800, height: 500 },
})

export const LIVE_SITES = [
  site('jaipurplotsdekho', 'Jaipur Plots Dekho', 'Real estate listing website', 'https://jaipurplotsdekho.com/'),
  site('astechnology', 'AS Technology', 'Jewellery machinery website', 'https://astechnology.org/'),
  site('adityaaem', 'Aditya Enterprises', 'Steel fabrication website', 'https://adityaaem.in/'),
  site('softcomfort', 'Soft Comfort Mattress', 'Mattress manufacturer website', 'https://softcomfort.in/'),
  site('advanceengineers', 'Advance Engineers', 'MEP engineering website', 'https://www.advanceengineers.org/'),
  site('taskriders', 'Task Riders', 'Bike rental website', 'https://taskriders.in/'),
]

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
    sub: 'Live websites we have designed and built for businesses in real estate, manufacturing, engineering and travel.',
    shape: 'site',
    items: LIVE_SITES,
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

// Homepage portfolio section (src/components/home/OurWork.jsx): real work only,
// in the card style of the catalog design page. `type` drives the filter chips.
const HOME_SITE_TITLES = {
  jaipurplotsdekho: 'Real Estate Website Design for Jaipur Plots Dekho',
  astechnology: 'Jewellery Machinery Website for AS Technology',
  adityaaem: 'Steel Fabrication Website for Aditya Enterprises',
  softcomfort: 'Mattress Brand Website for Soft Comfort',
  advanceengineers: 'MEP Engineering Website for Advance Engineers',
  taskriders: 'Bike Rental Website for Task Riders',
}

// Catalogue and brochure cards use the owner's printed mockups (src/data/mockups.js).
// Cards with a case study open it; the rest open the matching service page.
const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
const caseCard = (slug, image, type = 'catalog') => {
  const p = projectBySlug(slug)
  return p && { key: p.slug, type, shape: 'photo', title: p.title, line: p.industry, to: ROUTES.caseStudy(p.slug), image }
}
const workCard = (key, type, title, line, to, image) => ({ key, type, shape: 'photo', title, line, to, image })
const CATALOG_PATH = '/online-catalog-designing-service/'
const BROCHURE_PATH = '/brochure-design-service/'

const homeProjectCards = [
  caseCard('led-lighting-catalogue-design', MOCKUPS.agLight),
  workCard('nakhtal-living', 'catalog', 'Living Collection Catalogue for Nakhtal Furniture', 'Sofas, recliners and chairs', CATALOG_PATH, MOCKUPS.nakhtalLiving),
  caseCard('facade-panel-catalogue-design', MOCKUPS.adarshUdyog),
  caseCard('textile-fabric-catalogue-design', MOCKUPS.breathable),
  caseCard('bath-rug-catalogue-design', MOCKUPS.tri6),
  // Sixth catalogue card (owner, 4 Dec 2026), printed mockup supplied the same day.
  caseCard('jewellery-machinery-catalogue-design', MOCKUPS.asTechnology),
  // Owner-supplied mockups, 4 Dec 2026: three more cards keep the grid full (9).
  workCard('tss-vision', 'catalog', 'CCTV and LED TV Catalogue Design for TSS Vision', 'CCTV, networking and LED TVs', CATALOG_PATH, MOCKUPS.tssVision),
  workCard('seizo', 'catalog', 'Company Profile and Capability Catalogue for Seizo Technology', 'Precision sheet metal parts', CATALOG_PATH, MOCKUPS.seizo),
  // Ninth card: Intellibyte (owner keeps Roadrock and Nakhtal Home & Office off the homepage).
  workCard('intellibyte-catalog', 'catalog', 'Company Profile Design for Intellibyte Digital Systems', 'AI platform for public safety and retail security', BROCHURE_PATH, MOCKUPS.intellibyte),
  caseCard('pharma-packaging-brochure-design', MOCKUPS.heliumFoils, 'brochure'),
  workCard('intellibyte', 'brochure', 'Company Profile Design for Intellibyte Digital Systems', 'AI platform for public safety and retail security', BROCHURE_PATH, MOCKUPS.intellibyte),
  workCard('microtek', 'brochure', 'Transformer Brochure Design for Microtek Transformers', 'Power distribution transformers', BROCHURE_PATH, MOCKUPS.microtek),
  workCard('robotek', 'brochure', 'STEM Education Brochure Design for Robotek Science', 'Robotics and coding programs for children', BROCHURE_PATH, MOCKUPS.robotek),
].filter(Boolean)

const homeSiteCards = LIVE_SITES.map((s) => ({
  key: s.key,
  type: 'website',
  shape: 'site',
  title: HOME_SITE_TITLES[s.key],
  line: `Live site: ${s.domain}`,
  href: s.href,
  image: s.image,
}))

const homePackagingCards = [
  {
    key: 'cleome',
    type: 'packaging',
    shape: 'photo',
    title: 'Skincare Packaging Design for Cleome',
    line: 'Gift box, bottle, tube and cream jar',
    to: '/packaging-design-service/',
    image: { src: '/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', alt: 'Cleome skincare packaging design: green gift box with matching sunscreen bottle, face wash tube and anti-ageing cream jar', width: 1200, height: 800 },
  },
  {
    key: 'earth-shine',
    type: 'packaging',
    shape: 'photo',
    title: 'Hair Treatment Label Design for Earth Shine',
    line: 'Bottle labels in three colour versions',
    to: '/packaging-design-service/',
    image: { src: '/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', alt: 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions', width: 1200, height: 800 },
  },
]

const homeCards = [...homeProjectCards, ...homeSiteCards, ...homePackagingCards]

export const HOME_PORTFOLIO = {
  filters: [
    { id: 'catalog', label: 'Catalogue' },
    { id: 'brochure', label: 'Brochure & Company Profile' },
    { id: 'website', label: 'Website' },
    { id: 'packaging', label: 'Packaging & Labels' },
  ],
  // No "All" tab (owner, 4 Dec 2026): the section opens on the first type.
  items: homeCards,
}
