import { ROUTES } from './site'

// Homepage FAQ (5 questions, rewritten 4 Dec 2026 for buyer and AI search).
// The FAQPage JSON-LD and the static noscript text are built from this list.
// Prices and times must match src/data/services/pricing.js and CATALOG_PRICE.
export const FAQS = [
  {
    q: 'What does Coding Media do?',
    a: 'Coding Media is a website development, design and digital marketing company in Jaipur, Rajasthan. We build business websites and online stores, design catalogs, brochures and packaging, run SEO, GEO, social media and Google Ads, and build AI chatbots and WhatsApp agents. We have worked with 100+ businesses since 2017.',
    link: { to: ROUTES.services, label: 'See all services' },
  },
  {
    q: 'How much does a website cost with Coding Media?',
    a: 'Business websites start from ₹20,000. Catalog design starts from ₹799, SEO and GEO plans from ₹15,000 a month, and AI agents from ₹80,000. Your final price depends on the number of pages, the features and the content you already have. Send your requirements on WhatsApp and we will share a quote before any work starts.',
  },
  {
    q: 'How long does a website or design project take?',
    a: 'Simple websites and catalog designs are delivered from 1 week. Online stores and AI agents usually take from 2 weeks, and custom builds take 3 to 4 weeks or more. SEO and marketing work starts within 1 week. We confirm the timeline in your quote.',
  },
  {
    q: 'Do you work with businesses outside Jaipur?',
    a: 'Yes. We are based in Jaipur and take projects from Delhi, Mumbai and the rest of India. Briefs, feedback and approvals happen over WhatsApp, email and video calls, so you never need to visit our office.',
  },
  {
    q: 'Why choose Coding Media?',
    a: 'You get one team for your website, design, SEO and AI work, so there is one person to talk to. Starting prices are listed upfront, simple projects are ready from 1 week, and our designers and developers check every file before you see it. We have done this for 100+ clients since 2017.',
    link: { to: ROUTES.contact, label: 'Get a free quote' },
  },
]
