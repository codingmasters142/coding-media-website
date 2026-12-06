import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { ROUTES, SITE } from '../data/site'
import { CAREERS_SEO } from '../data/pageSeo'
import '../styles/home.css'
import '../styles/careers.css'

// /careers/ (live URL, kept). Built with the homepage's section heads, cards and
// FAQ accordion. Lists the kinds of work we hire for, not open positions: there
// is no confirmed list of vacancies, so the page asks people to send their work.
const applyText = encodeURIComponent('Hi Coding Media, I would like to apply for a job. Here is my CV and portfolio.')
const WHATSAPP_APPLY = `${SITE.whatsappHref}?text=${applyText}`

const ROLES = [
  ['Code', 'Website developers', 'Build business websites and online stores in WordPress, Shopify and React, and keep them fast on phones.'],
  ['PaintBrush', 'Graphic and catalog designers', 'Design product catalogs, brochures, book covers, labels and social media creatives for print and screen.'],
  ['Layout', 'UI/UX designers', 'Plan page layouts and user flows so visitors find what they need and send an enquiry.'],
  ['MagnifyingGlass', 'SEO and digital marketing', 'Help client websites show up on Google and in AI answers, and run social media campaigns.'],
  ['FilmSlate', 'Video editors', 'Edit product videos, reels and ads for brands that sell online and on social media.'],
  ['ChatCircleDots', 'Client support', 'Talk with clients, collect content and keep projects moving from brief to delivery.'],
]

const VALUES = [
  ['Handshake', 'Integrity', 'We tell clients what a job includes, what it costs and when it will be ready, and we keep to it.'],
  ['CheckCircle', 'Excellence', 'Work is checked against the brief before it goes to the client, down to product codes and phone layouts.'],
  ['Lightbulb', 'Innovation', 'We try new tools, from AI agents to better design software, when they help clients get results.'],
]

const STEPS = [
  ['PaperPlaneTilt', 'Send your work', 'Share your CV and two or three pieces of work you are proud of, on WhatsApp or by email.'],
  ['Eye', 'We review it', 'Our team looks at your work and checks it against the projects we have coming up.'],
  ['Phone', 'We call you', 'If there is a fit, we call to talk about the role, your experience and the next step.'],
]

const FAQS = [
  ['How do I apply for a job at Coding Media?', `Send your CV and a few samples of your work on WhatsApp at ${SITE.whatsapp} or by email to ${SITE.email}. Mention the kind of work you want to do.`],
  ['Do you have open positions right now?', 'Openings change with our projects, so we do not post a fixed list here. Send your work any time and we will contact you when a role fits your skills.'],
  ['What should I include with my application?', 'Your CV, links to your portfolio, GitHub or live websites, and a line on what you want to work on. Designers can send PDFs or images of finished work.'],
  ['Where is Coding Media based?', `We are based in ${SITE.locality}, ${SITE.region}, and work with clients across India. Ask about the work location for a role when you apply.`],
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
        ['Careers', `${SITE.url}${ROUTES.careers}`],
      ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  ],
}

function Cards({ items }) {
  return (
    <Reveal as="ul" className="services__grid stagger">
      {items.map(([icon, title, text]) => (
        <li key={title} className="service-card">
          <div className="service-card__head">
            <span className="service-card__icon">
              <Icon name={icon} size={26} />
            </span>
            <h3 className="service-card__title">{title}</h3>
          </div>
          <p className="service-card__text">{text}</p>
        </li>
      ))}
    </Reveal>
  )
}

export default function CareersPage() {
  return (
    <div className="home-page careers">
      <Seo {...CAREERS_SEO} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <section className="section careers-hero" aria-labelledby="careers-title">
        <div className="container careers-hero__inner">
          <h1 id="careers-title" className="careers-hero__title">
            Be Part of Our Growing <span className="text-accent">Tech Team</span>
          </h1>
          <p className="careers-hero__desc">
            Coding Media is a website development, design and digital marketing company in {SITE.locality}. We are
            looking for developers, designers and marketers who like doing careful work for real businesses.
          </p>
          <div className="careers-hero__actions">
            <Button href={WHATSAPP_APPLY} className="btn--whatsapp" target="_blank" rel="noopener noreferrer">
              <Icon name="WhatsappLogo" size={20} />
              Chat on WhatsApp
            </Button>
            <Button href={`mailto:${SITE.email}?subject=${encodeURIComponent('Job application')}`} variant="secondary">
              <Icon name="Envelope" size={20} />
              Email your CV
            </Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="roles-title" className="section-head__title">
              Jobs in Web Development, Design and <span className="text-accent">Marketing</span>
            </h2>
            <p className="section-head__desc">
              These are the kinds of work our team does every day. If your skills match one of them, send us your work.
            </p>
          </Reveal>
          <Cards items={ROLES} />
        </div>
      </section>

      <section className="section careers-tint" aria-labelledby="values-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="values-title" className="section-head__title">
              Our Core <span className="text-accent">Values</span>
            </h2>
            <p className="section-head__desc">How we work with clients and with each other.</p>
          </Reveal>
          <Cards items={VALUES} />
        </div>
      </section>

      <section className="section" aria-labelledby="apply-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="apply-title" className="section-head__title">
              How to Apply for a Job at <span className="text-accent">Coding Media</span>
            </h2>
            <p className="section-head__desc">Three short steps from your message to a conversation with our team.</p>
          </Reveal>
          <Reveal as="ol" className="careers-steps stagger">
            {STEPS.map(([icon, title, text], i) => (
              <li key={title} className="careers-step">
                <span className="careers-step__no">{i + 1}</span>
                <Icon name={icon} size={28} className="careers-step__icon" />
                <h3 className="careers-step__title">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section faq careers-tint" aria-labelledby="careers-faq-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="careers-faq-title" className="section-head__title">
              Questions About Working <span className="text-accent">With Us</span>
            </h2>
            <p className="section-head__desc">Short answers for people thinking of applying.</p>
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
        </div>
      </section>
    </div>
  )
}
