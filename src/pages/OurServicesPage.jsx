import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { ROUTES, SITE } from '../data/site'
import { OUR_SERVICES_SEO } from '../data/pageSeo'
import { inr, SERVICE_PRICING } from '../data/services/pricing'
import { CATALOG_PACKAGE, CATALOG_PRICE } from '../data/catalogDesign'
import '../styles/home.css'
import '../styles/our-services.css'

// /our-services/ (live indexed URL, kept). Built from the owner's brief, 6 Dec 2026:
// hero with real work, six service groups, why choose us, FAQ and an enquiry line.
// Linked from the footer only (owner). Prices come from the pricing data files.
const enquiryText = encodeURIComponent('Hi Coding Media, I would like a quotation for a project.')
const WHATSAPP_ENQUIRY = `${SITE.whatsappHref}?text=${enquiryText}`
const WEB_FROM = inr(SERVICE_PRICING['website-development'].from)

const SERVICES = [
  {
    icon: 'BookOpen',
    title: 'Catalog & Brochure Design',
    text: 'Turn product photos, specifications and pricing into a catalog buyers can browse, your sales team can share on WhatsApp and your printer can take to press.',
    links: [
      ['Explore catalog design', '/online-catalog-designing-service/'],
      ['View brochure design', '/brochure-design-service/'],
    ],
  },
  {
    icon: 'Package',
    title: 'Branding & Packaging Design',
    text: 'Give your business one consistent look across your logo, product labels, packaging and printed material.',
    links: [
      ['Explore logo design', '/logo-design-service/'],
      ['View packaging design', '/packaging-design-service/'],
      ['View label design', '/label-design-service/'],
    ],
  },
  {
    icon: 'Browser',
    title: 'Website Design & Development',
    text: 'Build a business website, landing page or online store that helps customers explore your products and send an enquiry.',
    links: [
      ['View website services', '/website-development-services/'],
      ['Explore e-commerce websites', '/e-commerce-website-design/'],
      ['View WordPress websites', '/wordpress-website-development-service/'],
    ],
  },
  {
    icon: 'PencilRuler',
    title: 'UI/UX Design',
    text: 'Plan how customers move through your website or app, from finding a product to completing a booking or purchase.',
    links: [
      ['Explore UI/UX design', '/ui-ux-design/'],
      ['View app UI design', '/app-ui-design-service/'],
    ],
  },
  {
    icon: 'MagnifyingGlass',
    title: 'Digital Marketing & SEO',
    text: 'Reach customers through Google Search, your Google Business Profile and social media, with content written for your services and location.',
    links: [
      ['Explore SEO services', '/seo-service/'],
      ['View social media marketing', '/social-media-marketing-service/'],
      ['View Google Ads', '/google-ads-service/'],
    ],
  },
  {
    icon: 'Robot',
    title: 'AI Agents & Business Automation',
    text: 'Answer routine customer questions, collect enquiry details and simplify follow-ups with chatbots and WhatsApp automation.',
    links: [
      ['Explore AI chatbots', '/ai-chatbot-development-service/'],
      ['View WhatsApp AI agents', '/whatsapp-ai-agent-service/'],
      ['View business automation', '/business-automation-service/'],
    ],
  },
]

const WHY = [
  {
    icon: 'SquaresFour',
    title: 'Consistent design across print and web',
    text: 'One product range can carry the same names, photos and brand styling across its catalog, website and social posts. For Aditya Enterprises we designed both the product catalog and the website.',
  },
  {
    icon: 'ListChecks',
    title: 'Experience with detailed product information',
    text: 'Industrial catalogs are full of model numbers, sizes and ratings. In the AG Light catalog, seven LED series share one table layout, so buyers can compare sizes and wattage at a glance.',
  },
  {
    icon: 'FileText',
    title: 'Files that suit how you sell',
    text: 'A print-ready file goes to your printer, a lighter PDF goes out on WhatsApp, and a web page with an enquiry button works for buyers who find you on Google. We tell you which ones your project needs.',
  },
  {
    icon: 'CheckCircle',
    title: 'A clear scope before work starts',
    text: 'Your written quotation lists what we will deliver, what we need from you and the timeline, so you can plan the project before it begins.',
  },
]

const FAQS = [
  [
    'Can I book just one service, such as catalog design or website development?',
    'Yes. You can hire us for a single service, such as one catalog or one website. Many clients start with one project and add others later.',
  ],
  [
    'Can Coding Media design my catalog and website using the same branding?',
    'Yes. We use the same logo, colours, fonts, product names and photos in both, so buyers see one brand whether they open your catalog or visit your website.',
  ],
  [
    'What should I share to get an accurate quotation?',
    'Tell us what you need, such as the number of catalog pages or products, or the website pages and features. Share your logo, product photos and text if you have them, and your target date.',
  ],
  [
    'How much does a catalog or website project cost?',
    `Catalog design is ${CATALOG_PRICE.label}, so an ${CATALOG_PACKAGE.pages}-page catalog costs ${CATALOG_PACKAGE.totalLabel}. Websites start from ${WEB_FROM}. The final quote depends on page count, product count, how ready your content is and the website features you need.`,
  ],
  [
    'Will I receive a print-ready catalog and a PDF for WhatsApp?',
    'Yes. Catalog projects include a print-ready PDF for your printer and a lighter PDF that is easy to send on WhatsApp. Your quote lists every file you will receive.',
  ],
  [
    'Can I work with Coding Media if my business is outside Jaipur?',
    'Yes. We work with businesses across India. Briefs, reviews and approvals happen on WhatsApp, email and video calls, so you do not need to visit our Jaipur office.',
  ],
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        ['Home', `${SITE.url}/`],
        ['Our Services', `${SITE.url}${ROUTES.servicesHub}`],
      ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  ],
}

function EnquiryButton() {
  return (
    <a href={WHATSAPP_ENQUIRY} className="btn btn--md os-btn--whatsapp" target="_blank" rel="noopener noreferrer">
      <Icon name="WhatsappLogo" size={20} />
      Send enquiry
    </a>
  )
}

export default function OurServicesPage() {
  return (
    <div className="home-page our-services">
      <Seo {...OUR_SERVICES_SEO} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <section className="os-hero" aria-labelledby="os-title">
        <div className="container os-hero__inner">
          <div className="os-hero__copy">
            <h1 id="os-title" className="os-hero__title">
              Design, Development and <span className="text-accent">Marketing Services</span>
            </h1>
            <p className="os-hero__desc">
              From the catalog your sales team shares to the website your buyers visit, Coding Media helps you present
              your business clearly. Get catalog design, branding, website development, digital marketing and AI
              automation from one team in Jaipur.
            </p>
            <div className="os-hero__actions">
              <EnquiryButton />
              <a href="#os-services" className="btn btn--secondary btn--md">
                Explore services
                <Icon name="ArrowDown" size={18} />
              </a>
            </div>
          </div>
          <picture className="os-hero__media">
            <source media="(max-width: 760px)" srcSet="/brand/our-services-hero-700.webp" />
            <img
              src="/brand/our-services-hero.webp"
              width="1400"
              height="1000"
              alt="Helium Foils product catalog designed by Coding Media, beside a laptop showing the Aditya Enterprises website we built"
              fetchPriority="high"
            />
          </picture>
        </div>
      </section>

      <section className="section" id="os-services" aria-labelledby="os-services-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="os-services-title" className="section-head__title">
              Our <span className="text-accent">Services</span>
            </h2>
            <p className="section-head__desc">
              Choose one service or combine a few. Open a service to see what is included and how it works.
            </p>
          </Reveal>
          <Reveal as="ul" className="services__grid os-grid stagger">
            {SERVICES.map((s) => (
              <li key={s.title} className="service-card">
                <div className="service-card__head">
                  <span className="service-card__icon">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <h3 className="service-card__title">{s.title}</h3>
                </div>
                <p className="service-card__text">{s.text}</p>
                <ul className="os-links">
                  {s.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to}>
                        {label}
                        <Icon name="ArrowRight" size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section os-tint" aria-labelledby="os-why-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="os-why-title" className="section-head__title">
              Why Businesses Choose <span className="text-accent">Coding Media</span>
            </h2>
            <p className="section-head__desc">How the way we work helps you sell, with examples from real client projects.</p>
          </Reveal>
          <Reveal as="ul" className="os-why stagger">
            {WHY.map((w) => (
              <li key={w.title} className="service-card">
                <div className="service-card__head">
                  <span className="service-card__icon">
                    <Icon name={w.icon} size={26} />
                  </span>
                  <h3 className="service-card__title">{w.title}</h3>
                </div>
                <p className="service-card__text">{w.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section faq" aria-labelledby="os-faq-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="os-faq-title" className="section-head__title">
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <p className="section-head__desc">Direct answers to what businesses ask before they hire us.</p>
          </Reveal>
          <Reveal as="ul" className="faq__list stagger">
            {FAQS.map(([q, a], i) => (
              <li key={q}>
                <details className="faq-item" open={i === 0}>
                  <summary className="faq-item__q">
                    <span>{q}</span>
                    <span className="faq-item__icon" aria-hidden="true" />
                  </summary>
                  <div className="faq-item__a">
                    <p>{a}</p>
                  </div>
                </details>
              </li>
            ))}
          </Reveal>
          <div className="os-cta">
            <p>Share what you need designed or built and get a project quotation.</p>
            <EnquiryButton />
          </div>
        </div>
      </section>
    </div>
  )
}
