import { ROUTES } from './site'

// Homepage FAQ (5 questions, rewritten 4 Dec 2026 for buyer and AI search).
// The FAQPage JSON-LD and the static noscript text are built from this list.
// No prices or delivery times on the homepage (owner, 4 Dec 2026).
export const FAQS = [
  {
    q: 'What does Coding Media do?',
    a: 'Coding Media is a website development, design and digital marketing company working with businesses across India. We build business websites and online stores, design catalogs, brochures and packaging, run SEO, GEO, social media and Google Ads, and build AI chatbots and WhatsApp agents. We have worked with 100+ businesses since 2017.',
    link: { to: ROUTES.services, label: 'See all services' },
  },
  {
    q: 'How much does a website or design project cost?',
    a: 'The price depends on what you need: the number of pages, the features and the content you already have. Each service page explains what affects the cost. Send your requirements on WhatsApp and we will share a quote before any work starts.',
  },
  {
    q: 'What should I send to get a quote?',
    a: 'Tell us what you need, who it is for and when you need it. Add your current website, logo, product list or any designs you like. Send it on WhatsApp or email, and we will reply with a quote and the timeline for your project.',
  },
  {
    q: 'Do you work with businesses across India?',
    a: 'Yes. We take projects from Mumbai, Delhi, Pune, every part of Rajasthan and the rest of India. Briefs, feedback and approvals happen over WhatsApp, email and video calls, so you never need to visit us.',
  },
  {
    q: 'Why choose Coding Media?',
    a: 'You get one team for your website, design, SEO and AI work, so there is one person to talk to. Our designers and developers check every file before you see it. We have done this for 100+ clients since 2017.',
    link: { to: ROUTES.contact, label: 'Get a free quote' },
  },
]
