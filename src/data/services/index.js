// Registry for the service pages that use the catalog page design
// (src/pages/ServiceDetailPage.jsx). Each page file lists its own content;
// svc() fills in the shared sections so every page has the same structure.
import { DESIGN_SERVICES } from './design'
import { WEB_SERVICES } from './web'
import { MARKETING_SERVICES } from './marketing'
import { AI_SERVICES } from './ai'
import { UIUX_SERVICES } from './uiux'
import { LIVE_SERVICES } from './live'
import { SERVICE_EXTRAS } from './extras'

const CATALOG = {
  id: 'catalog-design',
  path: '/online-catalog-designing-service/',
  name: 'Catalog Design',
  icon: 'BookOpen',
  group: 'design',
  short: 'Product catalogs for print and WhatsApp PDF.',
}

// Adds the master prompt extras (short hero, problem section, meta title, share
// image, real portfolio images) from extras.js to each page.
const withExtras = (s) => {
  const x = SERVICE_EXTRAS[s.id]
  if (!x) return s
  return {
    ...s,
    intro: x.intro,
    seo: { ...s.seo, title: x.title },
    problem: x.problem,
    ogImage: x.ogImage || `/brand/og/${s.id}.jpg`,
    ogAlt: x.ogAlt || `${s.name} by Coding Media`,
    portfolio: x.portfolio ? { ...s.portfolio, items: [...x.portfolio, ...s.portfolio.items.slice(x.portfolio.length)] } : s.portfolio,
  }
}

export const ALL_SERVICES = [...LIVE_SERVICES, ...DESIGN_SERVICES, ...WEB_SERVICES, ...MARKETING_SERVICES, ...AI_SERVICES, ...UIUX_SERVICES].map(withExtras)

const inGroup = (g) => ALL_SERVICES.filter((s) => s.group === g)

const BY_ID = Object.fromEntries([CATALOG, ...ALL_SERVICES].map((s) => [s.id, s]))

export const serviceById = (id) => BY_ID[id]

export const servicePath = (id) => BY_ID[id].path

// Every service page path, for the menu highlight and the sitemap.
export const SERVICE_PATHS = [CATALOG, ...ALL_SERVICES].map((s) => s.path)

// Service groups for the header Services dropdown, in the homepage order.
export const SERVICE_GROUPS = [
  { id: 'ai', title: 'AI Agent Development', icon: 'Robot', items: inGroup('ai') },
  { id: 'design', title: 'Graphic Design', icon: 'PaintBrush', items: [CATALOG, ...inGroup('design')] },
  { id: 'web', title: 'Website Development', icon: 'Code', items: inGroup('web') },
  { id: 'marketing', title: 'Digital Marketing and SEO', icon: 'Megaphone', items: inGroup('marketing') },
  { id: 'ecommerce', title: 'E-commerce Websites', icon: 'ShoppingCart', items: inGroup('ecommerce') },
  { id: 'uiux', title: 'UI/UX Design', icon: 'Layout', items: inGroup('uiux') },
]
