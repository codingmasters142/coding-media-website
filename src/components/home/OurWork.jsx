import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { CATALOG_PORTFOLIO, CATALOG_SEO } from '../../data/catalogDesign'
import { ROUTES } from '../../data/site'

// Gallery of real catalog and brochure work. Each tile opens the catalog
// examples on the catalog design page; the button opens the full portfolio
// (logos, websites and AI agents too).
const workHref = `${CATALOG_SEO.path}#cd-work`

export default function OurWork() {
  return (
    <section className="section our-work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="work-title" className="section-head__title">
            Our <span className="text-accent">Work</span>
          </h2>
          <p className="section-head__desc">Catalogs and brochures we have designed for manufacturers and suppliers.</p>
        </Reveal>

        <ul className="work-grid">
          {CATALOG_PORTFOLIO.map(({ slug, title, text, alt }) => (
            <li key={slug} className="work-tile">
              <Link to={workHref} className="work-tile__link">
                <img
                  className="work-tile__img"
                  src={`/portfolio/${slug}.webp`}
                  alt={alt}
                  width="640"
                  height="480"
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-tile__caption">
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="cs-more">
          <Link to={ROUTES.portfolio} className="btn btn--secondary btn--md">
            See more of our work <Icon name="ArrowRight" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
