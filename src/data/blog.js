import { ROUTES, SITE } from './site'
import { serviceById } from './services/index'
import { buyingGuides } from './buyingGuides'
import { CATALOG_PRICE } from './catalogDesign'
import { MOCKUPS as M } from './mockups'

// Featured picture for each post (owner, 5 Dec 2026): a real piece of our work
// that matches the topic. The share image (image) stays the service's og image.
// Real dates from the project history: every post went live on 5 Dec 2026 and was
// last edited on 6 Dec 2026. Change updated when a post's content changes.
const DATES = { published: '2026-12-05', updated: '2026-12-06' }

const pic = (src, alt, width, height) => ({ src, alt, width, height })
const COVERS = {
  catalog: pic(M.agLight.src, M.agLight.alt, 1536, 1024),
  'brochure-design-quotation-india': pic(M.heliumFoils.src, M.heliumFoils.alt, 1536, 1024),
  'company-profile-design-package-india': pic(M.intellibyte.src, M.intellibyte.alt, 1536, 1024),
  'packaging-design-cost-per-variant': pic('/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', 'Cleome skincare gift box packaging designed by Coding Media', 1200, 800),
  'product-label-design-quotation': pic('/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', 'Earth Shine hair treatment bottle labels designed by Coding Media', 1200, 800),
  'small-business-website-design-quotation-india': pic('/projects/websites/softcomfort.webp', 'Soft Comfort Mattress website designed by Coding Media', 800, 500),
}

// Real work shown on each post, at least four pictures (owner, 6 Dec 2026), so a
// buyer sees what we have made before they enquire. Plain pictures, no links.
const shot = (src, alt, width = 1200, height = 800) => ({ src, alt, width, height })
const site = (key, name, width = 800) => shot(`/projects/websites/${key}.webp`, `${name} website home page, built by Coding Media`, width, 500)
const pack = (file, alt) => shot(`/portfolio/packaging/${file}.webp`, alt)
const WORK = {
  catalog: ['Product Catalogs We Have Designed', [M.agLight, M.asTechnology, M.breathable, M.tri6]],
  'brochure-design-quotation-india': ['Brochures We Have Designed', [M.heliumFoils, M.microtek, M.roadrock, M.robotek]],
  'company-profile-design-package-india': ['Company Profiles and Brochures We Have Designed', [M.intellibyte, M.seizo, M.microtek, M.roadrock]],
  'packaging-design-cost-per-variant': ['Packaging We Have Designed', [
    pack('cleome-skincare-gift-box-packaging', 'Cleome skincare packaging design: green gift box with matching sunscreen bottle, face wash tube and anti-ageing cream jar'),
    pack('one-mint-mouth-freshener-sachets', 'One Mint Punjabi Mint mouth freshener sachet packaging design'),
    pack('earth-shine-nano-plastia-bottles-on-podium', 'Earth Shine Nano Plastia hair treatment bottles on a stone podium'),
    pack('earth-shine-hair-treatment-bottle-labels', 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions'),
  ]],
  'product-label-design-quotation': ['Labels We Have Designed', [
    pack('earth-shine-hair-treatment-bottle-labels', 'Earth Shine Nanoplastia hair treatment bottle label design in three colour versions'),
    pack('one-mint-sachet-label-artwork', 'One Mint sachet label artwork laid flat: front panel and back panel'),
    pack('one-mint-label-back-panel-ingredients-fssai', 'One Mint label back panel with ingredients in English and Hindi, MRP, net weight, batch details and FSSAI number'),
    pack('cleome-skincare-gift-box-packaging', 'Cleome skincare labels and gift box: sunscreen bottle, face wash tube and anti-ageing cream jar'),
  ]],
  'small-business-website-design-quotation-india': ['Websites We Have Built', [
    site('softcomfort', 'Soft Comfort Mattress'),
    site('adityaaem', 'Aditya Enterprises'),
    site('astechnology', 'AS Technology'),
    site('advanceengineers', 'Advance Engineers', 945),
  ]],
}
// One-tap choices for the sidebar WhatsApp quote card (owner, 6 Dec 2026):
// WhatsApp already gives us the buyer's name and number, so the card asks only
// what helps us quote, then opens the chat with the answers filled in.
const QUOTE = {
  catalog: { need: 'catalog design', options: ['Up to 8 pages', '9 to 20 pages', 'More than 20 pages', 'Not sure yet'] },
  'brochure-design-quotation-india': { need: 'brochure design', options: ['Bi-fold or tri-fold', 'Multi-page brochure', 'Company profile', 'Not sure yet'] },
  'company-profile-design-package-india': { need: 'company profile design', options: ['New company profile', 'Update an old profile', 'Not sure yet'] },
  'packaging-design-cost-per-variant': { need: 'packaging design', options: ['One product', 'A few variants', 'A full range', 'Not sure yet'] },
  'product-label-design-quotation': { need: 'label design', options: ['One label', 'Several variants', 'Not sure yet'] },
  'small-business-website-design-quotation-india': { need: 'a website', options: ['Business website', 'Online store', 'Redesign', 'Not sure yet'] },
}

const work = (key) => (WORK[key] ? { title: WORK[key][0], items: WORK[key][1] } : null)

// Owner's rate per page (catalogDesign.js), so the post never shows an old price.
const RATE = CATALOG_PRICE.from
const inr = (n) => `₹${n.toLocaleString('en-IN')}`
const PER = `${inr(RATE)} per page`

const headline = 'Product Catalog Design Costs in India'
const image = '/brand/og/online-catalog-designing-service.jpg'
const imageAlt = 'Coding Media product catalog design'
const blogSeo = {
  path: ROUTES.blog,
  title: 'Design and Website Cost Guides | Coding Media Blog',
  description: 'Guides to catalog, brochure, packaging, label and website design costs in India: what a quote should include, sample prices and how to plan your budget.',
  image,
  imageAlt,
}

const catalogueCost = {
  headline,
  path: `${ROUTES.blog}product-catalogue-design-costs-in-india/`,
  title: `${headline} | Coding Media`,
  description: `Product catalog design costs ${PER}. Compare sample costs for 8, 20 and 32 pages, and learn what affects your quote.`,
  image,
  imageAlt,
  cover: COVERS.catalog,
  work: work('catalog'),
  quote: QUOTE.catalog,
  ...DATES,
  lede: 'What decides the cost of a product catalog, with worked examples and what to ask for in your quote.',
  intro: `Product catalog design at Coding Media costs ${PER}. At this rate, an 8-page catalog costs ${inr(RATE * 8)} and a 20-page catalog costs ${inr(RATE * 20)}. Your final quote depends on the layout, product photos, technical details and files you need.`,
  priceRows: [
    ...[8, 20, 32].map((n) => [`${n} pages`, PER, inr(RATE * n)]),
  ],
  sections: [
    {
      title: 'What affects product catalog design charges?',
      items: [
        ['Number of products and pages', 'If you have 40 products and show four per page, you need 10 product pages. A cover, company introduction, category dividers and contact page can increase the total. An industrial machine with technical specifications may need a full page of its own.'],
        ['Product photos and editing', 'Clear, consistent photos are easier to work with. Ask for background removal, retouching, photography or 3D renders to be listed separately if your products need them.'],
        ['Layout and product information', 'A page with product names, photos and model numbers takes less layout work than one with diagrams, specification tables and multiple product variants. Sharing your information in a spreadsheet helps the designer estimate the work.'],
      ],
    },
    {
      title: 'Digital PDF, print-ready PDF or flipbook?',
      items: [
        ['Digital PDF', 'Choose a lightweight PDF that buyers can open easily on WhatsApp or by email. Check that product details are readable on a phone.'],
        ['Print-ready PDF', 'Share the printer’s page size and bleed requirements before design starts. Get a separate printing estimate based on paper, quantity, binding and finishing.'],
        ['Online flipbook', 'A flipbook lets customers browse the catalog through a link. Confirm setup, hosting and future update charges.'],
      ],
    },
    {
      title: 'How can you keep catalog design costs within budget?',
      items: [
        ['Organise your product details', 'Group products by category and include the model number, name, specifications and matching photo filename. Decide which variants need their own photos and which can fit in a table.'],
        ['Approve a sample page', 'Review image sizes and text readability before the layout is applied to the full catalog. Confirm the page count, revision rounds and any extra-page charges before work begins.'],
      ],
    },
    {
      title: 'Frequently asked questions',
      items: [
        ['How much does a 20-page product catalog cost?', `At ${PER}, a 20-page product catalog costs ${inr(RATE * 20)}. Confirm whether covers, image editing and delivery formats are included when you request a quote.`],
        ['Should I ask for a per-page rate or a fixed quote?', 'Per-page pricing is easy to calculate when the page count is settled. A fixed project quote can be easier to compare when you need a mix of design, image editing, copywriting and multiple file formats.'],
        ['Can I use the same catalog for WhatsApp and print?', 'Yes. The same design can be exported as a lightweight PDF for WhatsApp and a print-ready PDF for your printer. Ask for both formats in your quote.'],
        ['What should I share to get an accurate quote?', 'Share your product list, sample photos, logo, preferred page size and how you plan to distribute the catalog. Include the number of products and variants if you are unsure about the page count.'],
      ],
    },
  ],
}

// The catalog post's FAQ section doubles as its FAQPage schema.
catalogueCost.faqs = catalogueCost.sections.find((s) => s.title === 'Frequently asked questions')?.items || []

const guidePosts = buyingGuides.map((guide) => {
  const service = serviceById(guide.serviceId)
  return {
    ...guide,
    title: guide.seoTitle || `${guide.headline} | Coding Media`,
    label: guide.headline,
    path: `${ROUTES.blog}${guide.slug}/`,
    servicePath: service.path,
    serviceName: service.name,
    image: service.ogImage || '/og-brand-3.png',
    imageAlt: service.ogAlt || 'Coding Media',
    cover: COVERS[guide.slug],
    work: work(guide.slug),
    ...DATES,
    quote: QUOTE[guide.slug] || { need: service.name.toLowerCase(), options: ['New design', 'Redesign', 'Not sure yet'] },
  }
})

// Plain text of a paragraph that may mix strings and { label, to } links.
const plain = (p) => (Array.isArray(p) ? p.map((x) => (typeof x === 'string' ? x : x.label)).join('') : p)

// FAQPage JSON-LD for a guide with faqs, built from the same list as the page.
function faqSchema(post) {
  if (!post.faqs?.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
}

function articleSchema(post = catalogueCost) {
  const url = `${SITE.url}${post.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.headline,
        description: post.description,
        image: `${SITE.url}${post.image}`,
        mainEntityOfPage: url,
        datePublished: `${post.published}T10:00:00+05:30`,
        dateModified: `${post.updated}T10:00:00+05:30`,
        // Written by the founder (owner, 7 Dec 2026); publisher is the site-wide entity in index.html.
        author: { '@type': 'Person', '@id': `${SITE.url}/#founder`, name: SITE.founder.name, jobTitle: SITE.founder.jobTitle, worksFor: { '@id': `${SITE.url}/#organization` } },
        publisher: { '@id': `${SITE.url}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          ['Home', `${SITE.url}/`],
          ['Blogs', `${SITE.url}${ROUTES.blog}`],
          [post.headline, url],
        ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
    ],
  }
}

const blogCards = [
  { ...catalogueCost, label: catalogueCost.headline },
  ...guidePosts,
  // Real printed work on the card (not the share card, whose text gets cut).
  ...[['industrial-catalogue-design', M.asTechnology], ['electrical-catalogue-design', M.tssVision]].map(([id, cover]) => {
    const service = serviceById(id)
    return {
      path: service.path,
      label: service.name,
      description: service.short || service.seo.description,
      image: service.ogImage,
      imageAlt: service.ogAlt,
      cover: pic(cover.src, cover.alt, cover.width, cover.height),
    }
  }),
]

// Blog schema for the index page: the posts it lists, published by the site-wide business entity.
function blogIndexSchema() {
  const url = `${SITE.url}${ROUTES.blog}`
  const posts = [catalogueCost, ...guidePosts]
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: 'Coding Media Blog',
    description: blogSeo.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.headline,
      url: `${SITE.url}${p.path}`,
      datePublished: `${p.published}T10:00:00+05:30`,
      dateModified: `${p.updated}T10:00:00+05:30`,
    })),
  }
}

export { blogIndexSchema, articleSchema, blogCards, blogSeo, catalogueCost, faqSchema, guidePosts, plain }
