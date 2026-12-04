import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { STRENGTHS } from '../../data/compare'
import { ROUTES } from '../../data/site'

// "What You Get With Coding Media": six feature cards (icon and title on one
// line, a short line under them) and the quote button. About Coding Media
// only, at the owner's request (4 Dec 2026).
export default function Compare() {
  return (
    <section className="section compare" aria-labelledby="compare-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="compare-title" className="section-head__title">
            What You Get When You Work With <span className="text-accent">Coding Media</span>
          </h2>
          <p className="section-head__desc">
            One Jaipur team for your website, design and marketing, and the same people from the brief to after launch.
          </p>
        </Reveal>

        <Reveal as="ul" className="strengths stagger">
          {STRENGTHS.map((s) => (
            <li key={s.title} className="strength-card">
              <div className="strength-card__head">
                <span className="strength-card__icon">
                  <Icon name={s.icon} size={24} />
                </span>
                <h3 className="strength-card__title">{s.title}</h3>
              </div>
              <p className="strength-card__text">{s.text}</p>
            </li>
          ))}
        </Reveal>

        <div className="cs-more">
          <Button to={ROUTES.contact} size="md">
            Get a Free Quote
            <Icon name="ArrowRight" size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
