// Light service list for the header, footer, homepage and router. Built from
// nav.json, which scripts/gen-service-nav.mjs writes from the full registry
// (index.js) before every dev start and build. Import from here, not from
// index.js, in anything that loads on every page, so the full service
// content stays in the service page chunk.
import NAV from './nav.json'

const BY_ID = Object.fromEntries(NAV.services.map((s) => [s.id, s]))

export const servicePath = (id) => BY_ID[id].path

// Light record (id, path, name) of one service, for breadcrumbs.
export const navService = (id) => BY_ID[id]

// Every service page path, for the menu highlight.
export const SERVICE_PATHS = NAV.services.map((s) => s.path)

// Service pages rendered by ServiceDetailPage (everything except catalog design).
export const SERVICE_ROUTES = NAV.services.filter((s) => s.id !== 'catalog-design')

export const FOOTER_ONLY_SERVICES = NAV.services.filter((s) => s.menu === false)

export const SERVICE_GROUPS = NAV.groups.map((g) => ({ ...g, items: g.items.map((id) => BY_ID[id]) }))

export const BLOG_ROUTES = NAV.blog

// Footer "Industries we serve" band: shown only on service pages, with the
// industry links of the page's own main category (owner, 6 Dec 2026).
const GROUP_BY_MENU = { web: 'web', ecommerce: 'web', uiux: 'web', marketing: 'social', ai: 'ai', design: 'graphic' }
const GROUP_BY_ID = { 'catalog-design': 'catalog', 'brochure-design': 'brochure', 'social-media': 'social' }
const MENU_OF = Object.fromEntries(NAV.groups.flatMap((g) => g.items.map((id) => [id, g.id])))
const BY_PATH = Object.fromEntries(NAV.services.map((s) => [s.path, s]))

export const footerGroupFor = (path) => {
  const s = BY_PATH[path]
  if (!s) return null
  return s.footerGroup || GROUP_BY_ID[s.id] || GROUP_BY_MENU[MENU_OF[s.id]] || null
}
