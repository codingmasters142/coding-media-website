import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { COMPARE_OPTIONS, COMPARE_POINTS } from '../../data/compare'
import { ROUTES } from '../../data/site'

// Coding Media vs a freelancer vs a large agency: three cards with the same
// six points, marked yes, no or partly (icon plus a hidden word for screen
// readers, so the meaning never relies on colour alone). The Coding Media
// card sits in the middle, highlighted, and comes first on phones.
const MARK = {
  yes: { icon: 'Check', text: 'Yes' },
  no: { icon: 'X', text: 'No' },
  part: { icon: 'Minus', text: 'Partly' },
}

export default function Compare() {
  return (
    <section className="section compare" aria-labelledby="compare-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="compare-title" className="section-head__title">
            Why Hire <span className="text-accent">Coding Media</span> Over a Freelancer or Agency?
          </h2>
          <p className="section-head__desc">
            See what you get with each option before you choose who builds your website or runs your marketing.
          </p>
        </Reveal>

        <Reveal as="ul" className="compare__grid stagger">
          {COMPARE_OPTIONS.map((o) => (
            <li key={o.id} className={`compare-card${o.highlight ? ' compare-card--us' : ''}`}>
              <div className="compare-card__head">
                <span className="compare-card__icon">
                  <Icon name={o.icon} size={24} />
                </span>
                <div>
                  <h3 className="compare-card__name">{o.name}</h3>
                  <p className="compare-card__for">{o.bestFor}</p>
                </div>
              </div>
              <ul className="compare-card__list">
                {COMPARE_POINTS.map((point, i) => {
                  const m = MARK[o.marks[i]]
                  return (
                    <li key={point} className={`compare-card__point compare-card__point--${o.marks[i]}`}>
                      <span className="compare-card__mark">
                        <Icon name={m.icon} size={13} weight="bold" />
                      </span>
                      <span>
                        <span className="sr-only">{m.text}: </span>
                        {point}
                      </span>
                    </li>
                  )
                })}
              </ul>
              {o.highlight && (
                <Button to={ROUTES.contact} variant="light" size="md" className="compare-card__cta">
                  Get a Free Quote
                  <Icon name="ArrowRight" size={18} />
                </Button>
              )}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
