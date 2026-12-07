// Homepage portfolio data (src/components/home/OurWork.jsx). The separate
// /portfolio/ page was removed (owner, 5 Dec 2026). Real work only; cards open
// the matching service page or the live client site, never a case study.
import { PROJECTS } from './projects'
import { MOCKUPS } from './mockups'

// Card titles: "<Industry> Website Design for <Client>" (owner, 7 Dec 2026).
// Also used as the card heading on every website service page.
export const SITE_TITLES = {
  jaipurplotsdekho: 'Real Estate Website Design for JaipurPlotsDekho',
  astechnology: 'Jewellery Machinery Website Design for AS Technology',
  adityaaem: 'Steel Fabrication Website Design for Aditya Enterprises',
  softcomfort: 'Mattress Brand Website Design for Soft Comfort',
  advanceengineers: 'MEP Engineering Website Design for Advance Engineers',
  taskriders: 'Bike Rental Website Design for Task Riders',
}

// Live client websites. Screenshots captured 4 Dec 2026 (Jaipur Plots Dekho and Advance Engineers
// cropped from the owner's own browser captures the same day); recapture when a site changes.
const site = (key, name, type, url) => ({
  key,
  name,
  type,
  href: url,
  domain: new URL(url).hostname.replace(/^www\./, ''),
  title: SITE_TITLES[key],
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

// Homepage portfolio section (src/components/home/OurWork.jsx): real work only,
// in the card style of the catalog design page. `type` drives the filter chips.

// Catalog and brochure cards use the owner's printed mockups (src/data/mockups.js).
// Every card opens the matching service page, not a case study (owner, 5 Dec 2026).
const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
const caseCard = (slug, image, type = 'catalog') => {
  const p = projectBySlug(slug)
  return p && { key: p.slug, type, shape: 'photo', title: p.title, line: p.industry, to: type === 'brochure' ? BROCHURE_PATH : CATALOG_PATH, image }
}
const workCard = (key, type, title, line, to, image) => ({ key, type, shape: 'photo', title, line, to, image })
const CATALOG_PATH = '/online-catalog-designing-service/'
const BROCHURE_PATH = '/brochure-design-service/'

const homeProjectCards = [
  caseCard('led-lighting-catalogue-design', MOCKUPS.agLight),
  caseCard('textile-fabric-catalogue-design', MOCKUPS.breathable),
  caseCard('bath-rug-catalogue-design', MOCKUPS.tri6),
  // Sixth catalog card (owner, 4 Dec 2026), printed mockup supplied the same day.
  caseCard('jewellery-machinery-catalogue-design', MOCKUPS.asTechnology),
  // Owner-supplied mockups, 4 Dec 2026. Adarsh Udyog, Nakhtal and TSS Vision
  // removed from the homepage by the owner the same day (6 cards).
  workCard('seizo', 'catalog', 'Company Profile and Capability Catalog for Seizo Technology', 'Precision sheet metal parts', CATALOG_PATH, MOCKUPS.seizo),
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
  title: SITE_TITLES[s.key],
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
    { id: 'catalog', label: 'Catalog' },
    { id: 'brochure', label: 'Brochure & Company Profile' },
    { id: 'website', label: 'Website' },
    { id: 'packaging', label: 'Packaging & Labels' },
  ],
  // No "All" tab (owner, 4 Dec 2026): the section opens on the first type.
  items: homeCards,
}
