import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { T, Head, Faq } from '../components/catalog/CdBlocks'
import { ROUTES, SITE } from '../data/site'
import { FAQ_GROUPS, FAQ_INTRO, FAQ_SEO, faqSchema } from '../data/faqPage'
import '../styles/catalog-page.css'
import '../styles/company-pages.css'
import '../styles/legal.css'

// /faq/ : every common buyer question, grouped by topic, with FAQPage JSON-LD
// built from the same list (src/data/faqPage.js).
const Line = (props) => <Icon weight="regular" {...props} />

function Schema() {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])
  return <script type="application/ld+json">{JSON.stringify(faqSchema())}</script>
}

export default function FaqPage() {
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent('Hi Coding Media, I have a question about your services.')}`
  return (
    <div className="cd faq-page">
      <Seo title={FAQ_SEO.title} description={FAQ_SEO.description} path={FAQ_SEO.path} />
      <Schema />

      <section className="cd-hero" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">FAQ</li>
            </ol>
          </nav>
          <div className="cd-hub__hero">
            <h1 id="cd-title" className="company-page-title">
              Frequently Asked Questions
            </h1>
            <p className="cd-hero__intro">{FAQ_INTRO}</p>
            <ul className="cd-hub__jump">
              {FAQ_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#faq-${g.id}`}>
                    <Icon name={g.icon} size={18} />
                    {g.nav}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {FAQ_GROUPS.map((g, i) => (
        <section
          key={g.id}
          id={`faq-${g.id}`}
          className={`cd-sec faq-page__group${i % 2 === 0 ? ' cd-sec--tint' : ''}`}
          aria-labelledby={`h-${g.id}`}
        >
          <div className="cd-wrap">
            <Head id={`h-${g.id}`} t={g.title} sub={g.sub} />
            <Faq items={g.items} firstOpen={i === 0} />
          </div>
        </section>
      ))}

      <section className="cd-sec" aria-labelledby="faq-cta">
        <div className="cd-wrap">
          <Reveal className="faq-page__cta">
            <h2 id="faq-cta" className="cd-head__title">
              <T t={['Still Have a', 'Question?', '']} />
            </h2>
            <p>Send your question on WhatsApp or call us, and you get an answer from the team that would do your project.</p>
            <div className="cd-actions cd-actions--center">
              <a className="cd-btn cd-btn--wa" href={quote} target="_blank" rel="noopener noreferrer">
                <Icon name="WhatsappLogo" size={22} />
                Ask on WhatsApp
              </a>
              <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                <Line name="Phone" size={18} />
                Call {SITE.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
