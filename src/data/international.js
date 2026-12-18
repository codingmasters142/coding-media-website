import { INTL_PRICE } from './services/pricing'
import { SITE } from './site'
import { PROJECTS } from './projects'
import { MOCKUPS } from './mockups'
import { HUB_PAGES } from './intl/hub'
import { CATALOG_PAGES } from './intl/catalog'
import { PACKAGING_PAGES } from './intl/packaging'
import { COUNTRY_PAGES } from './intl/countries'

// International pages (owner's brief, 17 Dec 2026): 20 pages under
// /international/ for catalog and packaging buyers outside India, priced in
// USD. They are new pages: the Indian service pages stay as they are. Copy per
// page lives in src/data/intl/*.js; static HTML and JSON-LD come from
// scripts/prerender-head.mjs, which reads intlSchema() below.

export const INTL_BASE = '/international/'
export const intlPath = (slug) => (slug ? `${INTL_BASE}${slug}/` : INTL_BASE)

export const INTL_PAGES = [...HUB_PAGES, ...CATALOG_PAGES, ...PACKAGING_PAGES, ...COUNTRY_PAGES].map((page) => ({
  ...page,
  path: intlPath(page.slug),
}))

export const intlPage = (slug) => INTL_PAGES.find((p) => p.slug === slug)

// Prices: USD first, then approximate local amounts.
const SYMBOL = { GBP: '£', AUD: 'A$', AED: 'AED ' }
export const usd = (n) => `USD ${n}`
export const approx = (n, cur) => `about ${SYMBOL[cur]}${Math.round(n * INTL_PRICE.rates[cur])}`

// US spelling on most pages; UK spelling (and "catalogue", owner's choice,
// 17 Dec 2026) on the UK and Australia pages. Used on shared text.
const US_TO_UK = [[/catalog(?!ue)/g, 'catalogue'], [/Catalog(?!ue)/g, 'Catalogue'], [/jewelry/g, 'jewellery'], [/Jewelry/g, 'Jewellery'], [/color/g, 'colour'], [/fibers/g, 'fibres']]
const UK_TO_US = [[/catalogue/g, 'catalog'], [/Catalogue/g, 'Catalog'], [/jewellery/g, 'jewelry'], [/Jewellery/g, 'Jewelry'], [/colour/g, 'color'], [/fibres/g, 'fibers']]
export const localize = (text, spelling) =>
  (spelling === 'uk' ? US_TO_UK : UK_TO_US).reduce((s, [re, to]) => s.replace(re, to), text)

export function priceRows(page) {
  const rows = []
  if (page.kind !== 'packaging') rows.push({ label: localize('Catalog design', page.spelling), unit: 'per page', usd: INTL_PRICE.catalogPage })
  if (page.kind !== 'catalog') rows.push({ label: 'Packaging design', unit: 'per master design', usd: INTL_PRICE.packagingMaster })
  return rows.map((r) => ({ ...r, local: (page.currencies || []).map((c) => approx(r.usd, c)) }))
}

export const RATE_NOTE = `Local amounts are approximate, converted at ${INTL_PRICE.ratesDate} rates. You are invoiced in USD.`

// Real client work only (owner rule). Case studies link to their page;
// the rest are plain pictures with a line of fact.
const cover = (slug) => PROJECTS.find((p) => p.slug === slug).cover
export const WORK = {
  'ag-light': { image: cover('led-lighting-catalogue-design'), title: 'LED lighting catalog for AG Light', line: 'Seven light series, each with room photos and size and wattage tables. AG Light makes commercial and custom LED lights near Mumbai.', study: 'led-lighting-catalogue-design' },
  maral: { image: cover('textile-fabric-catalogue-design'), title: 'Fabric catalog for Maral Overseas', line: '14 knitted fabrics for activewear and casual wear, with plain explanations of each fabric technology.', study: 'textile-fabric-catalogue-design' },
  tri6: { image: cover('bath-rug-catalogue-design'), title: 'Bath rug catalog for Tri6', line: 'A landscape catalog of 19 bath rugs in cotton, microfiber and special fibres.', study: 'bath-rug-catalogue-design' },
  'as-technology': { image: cover('jewellery-machinery-catalogue-design'), title: 'Jewelry machinery catalog for AS Technology', line: 'One page per machine, with photos and a spec table, for a Mumbai supplier of 3D printers and jewelry making machines.', study: 'jewellery-machinery-catalogue-design' },
  aditya: { image: cover('steel-fabrication-catalogue-design'), title: 'Steel fabrication catalog for Aditya Enterprises', line: 'A product catalog for a steel fabricator and supplier in Mandideep, Madhya Pradesh.', study: 'steel-fabrication-catalogue-design' },
  adarsh: { image: cover('facade-panel-catalogue-design'), title: 'Facade panel catalog for Adarsh Udyog', line: '36 laser-cut facade patterns sorted into six design styles, ending with a material specification page.', study: 'facade-panel-catalogue-design' },
  helium: { image: cover('pharma-packaging-brochure-design'), title: 'Pharma packaging brochure for Helium Foils', line: 'An A4 brochure presenting 15 packaging product lines with photos and spec tables for pharma, food and FMCG buyers.', study: 'pharma-packaging-brochure-design' },
  nakhtal: { image: MOCKUPS.nakhtalLiving, title: 'Furniture catalogs for Nakhtal Furniture', line: 'Two collection catalogs: The Living Collection and the Home and Office Collection.' },
  seizo: { image: MOCKUPS.seizo, title: 'Company profile for Seizo Technology', line: 'A company profile and capability catalog for a precision sheet metal maker.' },
  cleome: { image: { src: '/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', alt: 'Cleome skincare packaging design: green gift box with matching sunscreen bottle, face wash tube and anti-ageing cream jar', width: 1200, height: 800 }, title: 'Skincare packaging for Cleome', line: 'A gift box with matching labels for a sunscreen bottle, a face wash tube and a cream jar.' },
  'earth-shine': { image: { src: '/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', alt: 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions', width: 1200, height: 800 }, title: 'Hair treatment labels for Earth Shine', line: 'Bottle labels for one product line in three colour versions.' },
  'one-mint': { image: { src: '/portfolio/packaging/one-mint-mouth-freshener-sachets.webp', alt: 'One Mint Punjabi Mint mouth freshener sachet label design, printed sachets with mint leaves', width: 1200, height: 800 }, title: 'Sachet packaging for One Mint', line: 'A mouth freshener sachet with front and back panels, ingredients in two languages and the batch details.' },
}

// The owner's terms for buyers abroad (17 Dec 2026), on every page. The free
// sample is for catalogs only (owner, 18 Dec 2026): trustFor() drops it on
// packaging pages.
export const TRUST = [
  { icon: 'ShieldCheck', title: 'NDA on request', text: 'Sign your NDA, or ours, before you send product files.' },
  { icon: 'Star', title: 'Free sample catalog page', text: 'For catalogs, see one page designed from your content before you pay.', catalogOnly: true },
  { icon: 'CreditCard', title: '50% advance', text: 'Half to start, the rest when the final files are ready.' },
  { icon: 'Bank', title: 'Wise, PayPal or bank transfer', text: 'Pay in USD by the method that suits your accounts team.' },
  { icon: 'Certificate', title: 'You own the final files', text: 'Full rights to the approved design pass to you on final payment.' },
  { icon: 'ChatCircleDots', title: 'WhatsApp, email and video call', text: 'Talk on the channel you prefer, with decisions confirmed in writing.' },
]

export const trustFor = (page) => TRUST.filter((t) => !(t.catalogOnly && page.kind === 'packaging'))

// JSON-LD for one page: WebPage, breadcrumb, the Service with its USD offer,
// and the FAQPage built from the visible FAQs.
export function intlSchema(page) {
  const url = `${SITE.url}${page.path}`
  const crumbs = [['Home', `${SITE.url}/`], ['International', `${SITE.url}${INTL_BASE}`]]
  if (page.slug) crumbs.push([page.nav, url])
  const offers = priceRows(page).map((r) => ({
    '@type': 'Offer',
    name: r.label,
    priceCurrency: 'USD',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: r.usd, priceCurrency: 'USD', unitText: r.unit.replace('per ', '') },
  }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, name: page.title, url, description: page.description, inLanguage: page.spelling === 'uk' ? 'en-GB' : 'en-US', about: { '@id': `${url}#service` } },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.serviceName,
        serviceType: page.serviceName,
        url,
        description: page.intro,
        provider: { '@id': `${SITE.url}/#organization` },
        ...(page.country ? { areaServed: { '@type': 'Country', name: page.country } } : {}),
        offers,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
}
