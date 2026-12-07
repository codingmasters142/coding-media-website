// Helpers for the industry service pages (owner's 60-topic brief, 6 Dec 2026).
// Each industry page is a normal service page (svc) that stays out of the
// header menu (menu: false), names its parent service for the breadcrumb and
// is listed in the footer under its service group (footerGroup).
import { svc } from './shared'
import { LIVE_SITES } from '../portfolio'

export const g = (icon, title, text) => ({ icon, title, text })
export const i = (icon, label, text) => ({ icon, label, text })
export const f = (icon, label) => ({ icon, label })
export const q = (question, a) => ({ q: question, a })
export const r = (icon, label) => ({ icon, label })
export const P = (t, sub, paras, results) => ({ t, sub, paras, results })

// Real client work with a caption (WorkCard on the service page).
export const work = (src, alt, title, text, width = 1600, height = 1000) => ({ src, alt, width, height, title, text })

// Live client websites, most relevant first. Each card opens the live site.
const SITE_ORDER = ['jaipurplotsdekho', 'astechnology', 'adityaaem', 'softcomfort', 'advanceengineers', 'taskriders']
export const liveSites = (...first) =>
  [...first, ...SITE_ORDER.filter((k) => !first.includes(k))].map((k) => {
    const w = LIVE_SITES.find((x) => x.key === k)
    return { src: w.image.src, alt: w.image.alt, href: w.href, name: w.name, title: w.title, domain: w.domain }
  })
export const SITES_SUB =
  'Live websites we have built for clients in real estate, manufacturing, engineering and travel. Open any site to see how it works on your phone.'

// Industry pages skip the shared "Why choose" block (the brief asks for no
// repeated why-choose-us paragraphs) and carry their own enquiry label.
export const industryPage = (cat, footerGroup, p) => ({
  ...svc(cat, {
    menu: false,
    unique: true,
    footerGroup,
    ogImage: `/brand/og/${p.id}.jpg`,
    ...p,
  }),
  why: null,
})
