import { ROUTES, SITE } from './site'
import { serviceById } from './services/index'
import { buyingGuides } from './buyingGuides'
import { CATALOG_PRICE } from './catalogDesign'
import { MOCKUPS as M } from './mockups'

// Featured picture for each post (owner, 5 Dec 2026): a real piece of our work
// that matches the topic. The share image (image) stays the service's og image.
const pic = (src, alt, width, height) => ({ src, alt, width, height })
const COVERS = {
  catalogue: pic(M.agLight.src, M.agLight.alt, 1536, 1024),
  'brochure-design-quotation-india': pic(M.heliumFoils.src, M.heliumFoils.alt, 1536, 1024),
  'company-profile-design-package-india': pic(M.intellibyte.src, M.intellibyte.alt, 1536, 1024),
  'packaging-design-cost-per-variant': pic('/portfolio/packaging/cleome-skincare-gift-box-packaging.webp', 'Cleome skincare gift box packaging designed by Coding Media', 1200, 800),
  'product-label-design-quotation': pic('/portfolio/packaging/earth-shine-hair-treatment-bottle-labels.webp', 'Earth Shine hair treatment bottle labels designed by Coding Media', 1200, 800),
  'small-business-website-design-quotation-india': pic('/projects/websites/softcomfort.webp', 'Soft Comfort Mattress website designed by Coding Media', 800, 500),
}

// Owner's rate per page (catalogDesign.js), so the post never shows an old price.
const RATE = CATALOG_PRICE.from
const inr = (n) => `₹${n.toLocaleString('en-IN')}`
const PER = `${inr(RATE)} per page`

const headline = 'Product Catalogue Design Costs in India'
const image = '/brand/og/online-catalog-designing-service.jpg'
const imageAlt = 'Coding Media product catalogue design'
const blogSeo = {
  path: ROUTES.blog,
  title: 'Blogs | Coding Media',
  description: 'Read Coding Media guides on catalogue design, website development and digital marketing.',
  image,
  imageAlt,
}

const catalogueCost = {
  headline,
  path: `${ROUTES.blog}product-catalogue-design-costs-in-india/`,
  title: `${headline} | Coding Media`,
  description: `Product catalogue design costs ${PER}. Compare sample costs for 8, 20 and 32 pages, and learn what affects your quote.`,
  image,
  imageAlt,
  cover: COVERS.catalogue,
  intro: `Product catalogue design at Coding Media costs ${PER}. At this rate, an 8-page catalogue costs ${inr(RATE * 8)} and a 20-page catalogue costs ${inr(RATE * 20)}. Your final quote depends on the layout, product photos, technical details and files you need.`,
  priceRows: [
    ...[8, 20, 32].map((n) => [`${n} pages`, PER, inr(RATE * n)]),
  ],
  sections: [
    {
      title: 'What affects product catalogue design charges?',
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
        ['Online flipbook', 'A flipbook lets customers browse the catalogue through a link. Confirm setup, hosting and future update charges.'],
      ],
    },
    {
      title: 'How can you keep catalogue design costs within budget?',
      items: [
        ['Organise your product details', 'Group products by category and include the model number, name, specifications and matching photo filename. Decide which variants need their own photos and which can fit in a table.'],
        ['Approve a sample page', 'Review image sizes and text readability before the layout is applied to the full catalogue. Confirm the page count, revision rounds and any extra-page charges before work begins.'],
      ],
    },
    {
      title: 'Frequently asked questions',
      items: [
        ['How much does a 20-page product catalogue cost?', `At ${PER}, a 20-page product catalogue costs ${inr(RATE * 20)}. Confirm whether covers, image editing and delivery formats are included when you request a quote.`],
        ['Should I ask for a per-page rate or a fixed quote?', 'Per-page pricing is easy to calculate when the page count is settled. A fixed project quote can be easier to compare when you need a mix of design, image editing, copywriting and multiple file formats.'],
        ['Can I use the same catalogue for WhatsApp and print?', 'Yes. The same design can be exported as a lightweight PDF for WhatsApp and a print-ready PDF for your printer. Ask for both formats in your quote.'],
        ['What should I share to get an accurate quote?', 'Share your product list, sample photos, logo, preferred page size and how you plan to distribute the catalogue. Include the number of products and variants if you are unsure about the page count.'],
      ],
    },
  ],
}

const guidePosts = buyingGuides.map((guide) => {
  const service = serviceById(guide.serviceId)
  return {
    ...guide,
    title: `${guide.headline} | Coding Media`,
    label: guide.headline,
    path: `${ROUTES.blog}${guide.slug}/`,
    servicePath: service.path,
    serviceName: service.name,
    image: service.ogImage || '/og-image.png',
    imageAlt: service.ogAlt || 'Coding Media',
    cover: COVERS[guide.slug],
  }
})

function articleSchema(post = catalogueCost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.headline,
    description: post.description,
    image: `${SITE.url}${post.image}`,
    mainEntityOfPage: `${SITE.url}${post.path}`,
    author: { '@type': 'Organization', name: 'Coding Media', url: SITE.url },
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

export { articleSchema, blogCards, blogSeo, catalogueCost, guidePosts }
