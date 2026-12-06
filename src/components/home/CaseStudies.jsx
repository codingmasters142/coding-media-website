import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { PROJECTS } from '../../data/projects'
import { ROUTES } from '../../data/site'

const projects = PROJECTS.slice(0, 3).map((project) => ({
  ...project,
  text: project.summary,
  to: ROUTES.caseStudy(project.slug),
  action: 'View case study',
}))

// Homepage shows the first three case studies; the rest are on /case-studies/.
const cards = projects

export default function CaseStudies() {
  return (
    <section className="section case-studies" aria-labelledby="cs-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="cs-title" className="section-head__title">
            Catalog and Brochure <span className="text-accent">Case Studies</span>
          </h2>
          <p className="section-head__desc">Read the brief, how we planned the pages and what each client received.</p>
        </Reveal>

        <ul className="cs-track">
          {cards.map(({ slug, title, category, cover, text, to, action }) => (
            <li key={slug} className="cs-card">
              <div className="cs-card__media">
                <img
                  className="cs-card__img"
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="cs-card__tag">{category}</span>
              </div>
              <div className="cs-card__body">
                {/* The title link stretches over the whole card, so the card is one click target */}
                <h3 className="cs-card__title">
                  <Link to={to} className="cs-card__link">{title}</Link>
                </h3>
                <p className="cs-card__text">{text}</p>
                <span className="cs-card__cta" aria-hidden="true">
                  {action} <Icon name="ArrowRight" size={16} />
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="cs-more">
          <Link to="/case-studies/" className="btn btn--secondary btn--md cs-all">
            View all case studies <Icon name="ArrowRight" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
