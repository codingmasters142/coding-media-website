import { ROUTES } from './site'

export const FAQS = [
  {
    q: 'What services does Coding Media offer?',
    a: 'We build business websites and online stores, design catalogs and brand materials, and provide SEO, digital marketing, UI/UX design and AI automation.',
    link: { to: ROUTES.services, label: 'Explore our services' },
  },
  {
    q: 'Do you work with businesses outside Jaipur?',
    a: 'Yes. We are based in Jaipur and work with businesses across India. Project briefs, feedback and approvals can happen over WhatsApp, email and video calls.',
  },
  {
    q: 'Can I combine several services in one project?',
    a: 'Yes. For example, you can plan a new website with SEO or have a product catalog designed alongside a catalog website. We agree on what each part needs before work begins.',
  },
  {
    q: 'How much will my project cost, and how long will it take?',
    a: 'The quote and timeline depend on the scope, the content you already have, and the features or deliverables you need. Share your requirements and we can discuss both before work begins.',
  },
  {
    q: 'What should I share to get started?',
    a: 'Tell us what you need, who it is for and when you need it. If you have a website, existing design files or examples you like, include those so we can understand the brief.',
    link: { to: ROUTES.contact, label: 'Discuss your project' },
  },
]
