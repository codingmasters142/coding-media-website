import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { HOME_PORTFOLIO } from '../../data/portfolio'
import { ROUTES } from '../../data/site'

// Homepage portfolio: real catalogue, brochure, website and packaging work in
// the card style of the catalog design page's portfolio grid. Filter chips
// switch between kinds of work; the button opens the full /portfolio/ page.
function WorkCard({ card }) {
  const { title, line, image, shape, to, href } = card
  const body = (
    <figure className="pf-home__fig">
      <span className={`pf-home__media pf-home__media--${shape}`}>
        <img src={image.src} srcSet={image.srcSet} sizes={image.srcSet ? '(max-width: 560px) 92vw, (max-width: 900px) 46vw, 384px' : undefined} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
      </span>
      <figcaption className="pf-home__cap">
        <h3>{title}</h3>
        <p>{line}</p>
      </figcaption>
    </figure>
  )
  return (
    <li className="pf-home__item">
      {href ? (
        <a className="pf-home__link" href={href} target="_blank" rel="noopener noreferrer">
          {body}
          <span className="sr-only"> (opens the live website in a new tab)</span>
        </a>
      ) : (
        <Link className="pf-home__link" to={to}>{body}</Link>
      )}
    </li>
  )
}

export default function OurWork() {
  const [filter, setFilter] = useState(HOME_PORTFOLIO.filters[0].id)
  const cards = HOME_PORTFOLIO.items.filter((c) => c.type === filter)

  return (
    <section className="section our-work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="work-title" className="section-head__title">
            Catalogue, Brochure and Website <span className="text-accent">Portfolio</span>
          </h2>
          <p className="section-head__desc">
            Real work for our clients, from product catalogues and company profiles to live websites, packaging and logos. Pick a type to filter.
          </p>
        </Reveal>

        <div className="pf-home__chips" role="group" aria-label="Show work by type">
          {HOME_PORTFOLIO.filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="pf-home__chip"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="pf-home__grid" aria-live="polite">
          {cards.map((card) => (
            <WorkCard key={card.key} card={card} />
          ))}
        </ul>

        <div className="cs-more">
          <Link to={ROUTES.portfolio} className="btn btn--secondary btn--md">
            View full portfolio <Icon name="ArrowRight" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
