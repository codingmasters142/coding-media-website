import Reveal from '../ui/Reveal'
import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'
import { SERVICES } from '../../data/services'

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="services-title" className="section-head__title">
            Website, Design, SEO and AI Services in <span className="text-accent">Jaipur</span>
          </h2>
          <p className="section-head__desc">
            Choose one service or combine a few. Each card shows where the price starts, so you know the budget before you ask for a quote.
          </p>
        </Reveal>

        <Reveal as="ul" className="services__grid stagger">
          {SERVICES.map((s) => (
            <li key={s.id} className="service-card">
              <div className="service-card__head">
                <span className="service-card__icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3 className="service-card__title">{s.title}</h3>
              </div>
              <p className="service-card__text">{s.summary}</p>
              {s.links && (
                <ul className="service-card__links">
                  {s.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? <Link to={l.to}>{l.label}<Icon name="ArrowRight" size={12} /></Link> : <span>{l.label}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
