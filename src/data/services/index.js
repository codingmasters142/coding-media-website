// Registry for the service pages that use the catalog page design
// (src/pages/ServiceDetailPage.jsx). Each page file lists its own content;
// svc() fills in the shared sections so every page has the same structure.
import { DESIGN_SERVICES } from './design'
import { WEB_SERVICES } from './web'
import { MARKETING_SERVICES } from './marketing'
import { AI_SERVICES } from './ai'
import { UIUX_SERVICES } from './uiux'
import { LIVE_SERVICES } from './live'
import { LANDING_SERVICES } from './landing'
import { MORBI_SERVICES } from './morbi'
import { KISHANGARH_SERVICES } from './kishangarh'
import { INDUSTRY_WEB } from './industries-web'
import { INDUSTRY_MARKETING } from './industries-marketing'
import { INDUSTRY_DESIGN } from './industries-design'
import { INDUSTRY_AI } from './industries-ai'
import { SOFTWARE_SERVICES } from './software'
import { SERVICE_EXTRAS } from './extras'
import { SERVICE_PRICING, inr, isFixedPage, priceLabel, timeLabel } from './pricing'
import { quickAnswers, brandFaq, uniqueAnswers } from './answers'
import { INDUSTRY_TOPICS } from './industry-topics'
import { PROJECTS } from '../projects'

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
    portfolio: x.portfolio ? { ...s.portfolio, ...(x.portfolioSub && { sub: x.portfolioSub }), ...(x.portfolioT && { t: x.portfolioT }), items: [...x.portfolio, ...s.portfolio.items.slice(x.portfolio.length)] } : s.portfolio,
  }
}

// Adds the owner's starting prices and delivery times (pricing.js, 4 Dec 2026):
// buyer-intent meta tags, the delivery time in the hero (no price there), price and time rows in the
// at-a-glance box, a direct answer at the top of the cost section, and the
// price and time in the matching FAQ answers (cost question moved first).
const COST_Q = /^how much/i
const TIME_Q = /^how long/i
const GEO_FAQ = {
  q: 'Do you offer GEO for AI search tools like ChatGPT?',
  a: 'Yes. GEO (generative engine optimisation) is part of the same monthly plan. Your pages get clear answers, FAQs and structured data, so AI tools such as ChatGPT, Gemini and Google AI Overviews can understand your business. No one can guarantee that an AI tool will mention you, so the report shows what was done and what changed.',
}

const withPricing = (s) => {
  // Morbi pages carry their own entry (s.pricing), built from the parent page's price.
  const pr = SERVICE_PRICING[s.id] || s.pricing
  if (!pr) return s
  const price = priceLabel(pr)
  const time = timeLabel(pr)
  const costFaqLead = !pr.from
    ? ''
    : isFixedPage(pr)
      ? `Design costs ${inr(pr.from)} per page. `
      : ['product', 'page', 'slide'].includes(pr.per)
      ? `Prices start from ${inr(pr.from)} per ${pr.per}. `
      : pr.per
      ? `Plans start from ${inr(pr.from)} a ${pr.per}. `
      : s.group === 'ai'
        ? `Builds start from ${inr(pr.from)}. `
        : `Prices start from ${inr(pr.from)}. `
  const timeFaqLead = pr.start ? '' : `A simple project is ready from ${pr.time}. `
  const faqItems = s.faq.items.map((f) => {
    if (COST_Q.test(f.q) && costFaqLead) return { ...f, a: costFaqLead + f.a }
    if (TIME_Q.test(f.q) && timeFaqLead) return { ...f, a: timeFaqLead + f.a }
    return f
  })
  const isCost = (f) => pr.from && COST_Q.test(f.q)
  const costFirst = [...faqItems.filter(isCost), ...faqItems.filter((f) => !isCost(f))]
  const after = pr.start ? `Work starts within ${pr.time} of saying yes.` : `A simple project is delivered from ${pr.time}.`
  const answer = pr.from
    ? isFixedPage(pr)
      ? `${s.name} at Coding Media costs ${inr(pr.from)} per page, so a ${s.pricePages || 8}-page catalog costs ${inr(pr.from * (s.pricePages || 8))}. ${after}`
      : `${pr.costLine || `${s.name} at Coding Media starts from ${price.replace('Starts from ', '')}.`} ${after}`
    : `${s.name} is quoted after we see your brief, so you know the price before work starts. ${after}`
  const glance = [...s.glance]
  const at = glance.findIndex((g) => g.label === 'Where we work')
  glance.splice(at < 0 ? glance.length : at, 0,
    { icon: 'CurrencyInr', label: isFixedPage(pr) ? 'Price' : 'Starting price', value: pr.from ? price : 'Custom quote on WhatsApp' },
    { icon: 'Clock', label: pr.start ? 'Start time' : 'Delivery time', value: `${pr.start ? 'Within' : 'From'} ${pr.time}` })
  return {
    ...s,
    price: { ...pr, label: price, timeLabel: time },
    seo: { ...s.seo, title: pr.title, description: pr.desc },
    // No prices in the hero (owner, 5 Dec 2026): delivery time only; prices stay in the cost section.
    points: [time, ...s.points.filter((p) => p !== time).slice(0, 2)],
    glance,
    cost: { ...s.cost, paras: [answer, ...s.cost.paras] },
    faq: { ...s.faq, items: s.id === 'seo' ? [...costFirst.slice(0, 1), GEO_FAQ, ...costFirst.slice(1)] : costFirst },
  }
}

// Quick answers for AI search (answers.js, 4 Dec 2026) and one conversational
// brand FAQ, added before the "outside India" FAQ that closes each list.
const ANSWER_CAT = { ecommerce: 'web', 'video-editing': 'design' }
const withAnswers = (s) => {
  if (s.unique) return { ...s, answers: uniqueAnswers(s) }
  const cat = ANSWER_CAT[s.id] || ANSWER_CAT[s.group] || s.group
  const items = [...s.faq.items]
  items.splice(Math.max(items.length - 1, 0), 0, brandFaq(s))
  return { ...s, answers: quickAnswers(s, cat), faq: { ...s.faq, items } }
}

// Industry topics answered on an existing page (industry-topics.js, 6 Dec 2026):
// topic cards first in the industries section, one buyer FAQ before the
// closing question, and links to the new industry pages in Related services.
const withIndustryTopics = (s) => {
  const t = INDUSTRY_TOPICS[s.id]
  if (!t) return s
  const drop = new Set([...(t.drop || []), ...t.items.map((x) => x.label)])
  const items = [...t.items, ...s.industries.items.filter((x) => !drop.has(x.label))].slice(0, Math.max(12, t.items.length))
  const faq = [...s.faq.items]
  if (t.faq) faq.splice(Math.max(faq.length - 1, 0), 0, t.faq)
  const related = [...new Set([...(t.related || []), ...s.related.items])].filter((id) => id !== s.id).slice(0, 6)
  return { ...s, industries: { ...s.industries, items }, faq: { ...s.faq, items: faq }, related: { ...s.related, items: related } }
}

// Real case study for an industry page (industry-own.js): title and summary
// from projects.js, shown under the portfolio (7 Dec 2026).
const withCaseStudy = (s) => {
  const pr = s.caseStudy?.slug && PROJECTS.find((x) => x.slug === s.caseStudy.slug)
  if (s.caseStudy?.slug && !pr) throw new Error(`No project ${s.caseStudy.slug} for ${s.id}`)
  return pr ? { ...s, caseStudy: { ...s.caseStudy, title: pr.title, summary: pr.summary } } : s
}

export const ALL_SERVICES = [...LIVE_SERVICES, ...DESIGN_SERVICES, ...LANDING_SERVICES, ...WEB_SERVICES, ...MARKETING_SERVICES, ...AI_SERVICES, ...UIUX_SERVICES, ...INDUSTRY_WEB, ...INDUSTRY_MARKETING, ...INDUSTRY_DESIGN, ...INDUSTRY_AI, ...SOFTWARE_SERVICES, ...MORBI_SERVICES, ...KISHANGARH_SERVICES]
  .map(withExtras)
  .map(withPricing)
  .map(withAnswers)
  .map(withIndustryTopics)
  .map(withCaseStudy)

// Pages with menu: false (the footer-only keyword pages in landing.js) stay
// out of the header Services dropdown.
const inGroup = (g) => ALL_SERVICES.filter((s) => s.group === g && s.menu !== false)

// Puts the listed ids first, in that order, and keeps the rest as they were.
const orderFirst = (list, ids) => [...ids.map((id) => list.find((s) => s.id === id)).filter(Boolean), ...list.filter((s) => !ids.includes(s.id))]

// Footer-only keyword and industry pages (owner, 4 and 6 Dec 2026): linked from the footer only.
export const FOOTER_ONLY_SERVICES = ALL_SERVICES.filter((s) => s.menu === false)

const BY_ID = Object.fromEntries([CATALOG, ...ALL_SERVICES].map((s) => [s.id, s]))

export const serviceById = (id) => BY_ID[id]

export const servicePath = (id) => BY_ID[id].path

// Every service page path, for the menu highlight and the sitemap.
export const SERVICE_PATHS = [CATALOG, ...ALL_SERVICES].map((s) => s.path)

// Service groups for the header Services dropdown, in the homepage order.
export const SERVICE_GROUPS = [
  { id: 'ai', title: 'AI Agent Development', icon: 'Robot', items: inGroup('ai') },
  // Brochure, packaging and book cover sit right under catalog design (owner, 10 Dec 2026).
  { id: 'design', title: 'Graphic Design', icon: 'PaintBrush', items: [CATALOG, ...orderFirst(inGroup('design'), ['brochure-design', 'packaging-design', 'book-cover-design'])] },
  // Website and e-commerce share one group (owner, 6 Dec 2026), which makes room for business software.
  { id: 'web', title: 'Website and E-commerce', icon: 'Code', items: [...inGroup('web'), ...inGroup('ecommerce')] },
  { id: 'software', title: 'Business Software and CRM', icon: 'Database', items: inGroup('software') },
  { id: 'marketing', title: 'Digital Marketing and SEO', icon: 'Megaphone', items: inGroup('marketing') },
  { id: 'uiux', title: 'UI/UX Design', icon: 'Layout', items: inGroup('uiux') },
]
