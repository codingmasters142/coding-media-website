import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { FAQS } from '../../data/faqs'

// Accordion built on <details>, so it works without JavaScript. The same
// questions are added as FAQPage structured data for search engines.
const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function FAQ() {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <div className="container">
        <Reveal className="section-head">
          <h2 id="faq-title" className="section-head__title">
            Questions About Our <span className="text-accent">Services and Prices</span>
          </h2>
          <p className="section-head__desc">
            Straight answers on cost, delivery time and how to start, before you hire us.
          </p>
        </Reveal>

        <Reveal as="ul" className="faq__list stagger">
          {FAQS.map((f, i) => (
            <li key={f.q}>
              <details className="faq-item" open={i === 0}>
                <summary className="faq-item__q">
                  <span>{f.q}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__a">
                  <p>{f.a}</p>
                  {f.link && (
                    <Link to={f.link.to} className="faq-item__link">
                      {f.link.label}
                      <Icon name="ArrowRight" size={16} />
                    </Link>
                  )}
                </div>
              </details>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
