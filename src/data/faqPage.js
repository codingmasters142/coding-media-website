import { ROUTES, SITE } from './site'
import { servicePath } from './services/nav'
import { SERVICE_PRICING, inr } from './services/pricing'
import { CATALOG_PRICE } from './catalogDesign'

// /faq/ page (added 4 Dec 2026): buyer questions grouped by topic. The page,
// its FAQPage JSON-LD and the static noscript HTML (scripts/prerender-head.mjs)
// all use this list. Starting prices come from pricing.js / CATALOG_PRICE so
// they always match the service pages; never type a price here.

const WEB = inr(SERVICE_PRICING['website-development'].from)
const SEO = inr(SERVICE_PRICING.seo.from)
const AI = inr(SERVICE_PRICING['ai-chatbot'].from)
const CATALOG = inr(CATALOG_PRICE.from)
const PACKAGING = inr(SERVICE_PRICING['packaging-design'].from)
const BOOK = inr(SERVICE_PRICING['book-cover-design'].from)
const BROCHURE = inr(SERVICE_PRICING['brochure-design'].from)

export const FAQ_PATH = ROUTES.faq

export const FAQ_SEO = {
  path: FAQ_PATH,
  title: 'FAQs: Website, Design and SEO Prices | Coding Media Jaipur',
  description: `Answers before you hire Coding Media in Jaipur: website cost from ${WEB}, timelines, payments, ownership, revisions, SEO results and how projects work.`,
  image: '/og-brand-3.png',
  imageAlt: 'Coding Media: website development, digital marketing and creative design in Jaipur',
}

export const FAQ_INTRO =
  'Straight answers to what clients ask us before they hire us: cost, time, payments, who owns the work and how projects run from Jaipur to anywhere in India.'

export const FAQ_GROUPS = [
  {
    id: 'working-with-us',
    icon: 'Handshake',
    title: ['Working', 'with Coding Media'],
    nav: 'Working with us',
    sub: 'Who we are, where we work and how a project starts.',
    items: [
      {
        q: 'What does Coding Media do?',
        a: 'Coding Media is a Jaipur company that builds websites and online stores, designs catalogs, brochures, packaging and logos, runs SEO, GEO and social media marketing, and builds AI chatbots and WhatsApp agents. We have worked with businesses across India since 2017.',
        link: { to: ROUTES.services, label: 'See all services' },
      },
      {
        q: 'Do you work with clients outside Jaipur?',
        a: 'Yes. Our team is in Jaipur, Rajasthan, and we take projects from Mumbai, Delhi, Pune, all over Rajasthan and the rest of India. Briefs, reviews and approvals happen on WhatsApp, email and video calls, so you never need to visit us.',
      },
      {
        q: 'How does a project start?',
        a: 'Send us what you need on WhatsApp or email. We ask a few questions, then send a written quote with the work, price, timeline and payment schedule. Work starts once you accept the quote and pay the first instalment it lists.',
        link: { to: ROUTES.contact, label: 'Contact us' },
      },
      {
        q: 'What should I send to get a quote?',
        a: 'Tell us what you need, who it is for and when you need it. Add your logo, current website, product list or designs you like if you have them. The more we know, the closer the quote is to the final price.',
      },
      {
        q: 'Can I hire you for more than one service?',
        a: 'Yes. Many clients order a website with SEO, or a catalog with a catalog website. One team plans the whole job, so the design and content match and you deal with one contact.',
      },
    ],
  },
  {
    id: 'prices',
    icon: 'CurrencyInr',
    title: ['Prices', 'and Payments'],
    nav: 'Prices and payments',
    sub: 'Starting prices, what changes the cost and how you pay.',
    items: [
      {
        q: 'How much does a website cost in Jaipur?',
        a: `Our business websites start from ${WEB}. The final price depends on the number of pages, features such as online payments or booking, and whether you already have text and photos. You get a fixed quote before any work starts.`,
        link: { to: servicePath('website-development'), label: 'Website development' },
      },
      {
        q: 'How much do catalog design, packaging design, SEO and AI chatbots cost?',
        a: `Catalog design costs ${CATALOG} per page, packaging design starts from ${PACKAGING} per product, book design from ${BOOK} per page, brochure design from ${BROCHURE} per page, SEO and GEO plans from ${SEO} a month, and AI chatbots and agents from ${AI}. Other design services such as logos are quoted after we see your brief.`,
        link: { to: ROUTES.services, label: 'Compare services' },
      },
      {
        q: 'How do payments work?',
        a: 'Your quote lists the payment schedule. The first payment starts the project and the rest is due at the stages written in the quote. Prices are in Indian Rupees, with GST added where it applies.',
      },
      {
        q: 'Are there any other costs?',
        a: 'Costs paid to other companies are separate unless your quote includes them. These include your domain name, hosting, paid plugins or themes, stock photos, printing and ad spend on Google or Meta. We tell you about them before you commit.',
      },
    ],
  },
  {
    id: 'projects',
    icon: 'Clock',
    title: ['Timelines,', 'Revisions and Ownership'],
    nav: 'Timelines and ownership',
    sub: 'How long work takes, how changes work and what you own at the end.',
    items: [
      {
        q: 'How long does a website or design project take?',
        a: 'A simple website or catalog can be ready from 1 week. Online stores and larger sites usually take 2 to 4 weeks. The date in your quote assumes we get your content and feedback on time; delays on either side move the date.',
      },
      {
        q: 'How many revisions do I get?',
        a: 'Your quote says how many rounds of changes are included. Changes after you approve a design or a live website are quoted as new work, and we always tell you the cost before we start.',
      },
      {
        q: 'Will I own my website and design files?',
        a: 'Yes. When the project is fully paid, the final designs, text and website files we made for you are yours. Your domain and hosting should be in your name, and we hand over all logins at the end.',
        link: { to: ROUTES.terms, label: 'Read our terms' },
      },
      {
        q: 'Do you help after the website goes live?',
        a: 'Yes. Your quote lists the support included after launch. After that, we can handle updates, backups and fixes on a maintenance plan or as separate small jobs.',
      },
    ],
  },
  {
    id: 'seo-ai',
    icon: 'MagnifyingGlass',
    title: ['SEO, GEO', 'and AI'],
    nav: 'SEO, GEO and AI',
    sub: 'What search and AI work can and cannot promise.',
    items: [
      {
        q: 'Can you guarantee first page on Google?',
        a: 'No honest agency can, because Google decides rankings. What we promise is the work in your plan: fixing technical problems, writing pages for the terms your buyers search, local SEO and monthly reports that show what we did and what changed.',
        link: { to: servicePath('seo'), label: 'SEO services' },
      },
      {
        q: 'What is GEO?',
        a: 'GEO means Generative Engine Optimization. It is the work that helps AI tools such as ChatGPT, Gemini and Google AI Overviews understand your business and mention it in their answers: clear facts, question-and-answer content and structured data. We include it with our SEO plans.',
      },
      {
        q: 'What can an AI chatbot do for my business?',
        a: 'An AI chatbot answers customer questions on your website or WhatsApp at any hour, using your own products, prices and policies. It can collect enquiries and pass them to your team. We set it up, train it on your content and test it before launch.',
        link: { to: servicePath('ai-chatbot'), label: 'AI chatbot development' },
      },
    ],
  },
  {
    id: 'privacy',
    icon: 'FileText',
    title: ['Privacy', 'and Your Data'],
    nav: 'Privacy',
    sub: 'How we handle your details and the logins you share.',
    items: [
      {
        q: 'Is my business information kept private?',
        a: 'Yes. Your files, logins and unpublished work are used only for your project and shared only with the people working on it. We return or change logins when the project ends.',
        link: { to: ROUTES.privacy, label: 'Privacy Policy' },
      },
      {
        q: 'Does this website use cookies?',
        a: 'Yes, but only if you accept them. We use Google Analytics cookies to see which pages people visit. If you press Reject, they are not set and the website works the same. We use no advertising cookies. You can change your choice with the Cookie settings link at the bottom of any page.',
        link: { to: ROUTES.cookies, label: 'Cookie Policy' },
      },
    ],
  },
]

export const FAQ_ALL = FAQ_GROUPS.flatMap((g) => g.items)

export function faqSchema() {
  const url = `${SITE.url}${FAQ_PATH}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        publisher: { '@id': `${SITE.url}/#organization` },
        mainEntity: FAQ_ALL.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
}
