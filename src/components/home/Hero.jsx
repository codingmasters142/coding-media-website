import Button from '../ui/Button'
import Icon from '../ui/Icon'
import HeroVisual from './HeroVisual'
import { GoogleMark, Stars } from '../ui/GoogleRating'
import { ROUTES, SITE } from '../../data/site'

// Star ratings from the owner's figures (SITE.trust): Google and IndiaMART.
const RATINGS = SITE.trust.filter((t) => t.stars)
import { HERO_LEAD, HERO_POINTS as POINTS, HERO_WORDS as WORDS } from '../../data/hero'

// `visual` swaps the right column: the photo panel (default) or the laptop
// mockup used by the 'laptop' hero option.
export default function Hero({ visual = <HeroVisual /> }) {

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__light" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {WORDS.map((w, i) => (
              <span key={w.t} className="hero__word-wrap">
                <span
                  className={`hero__word${w.accent ? ' hero__accent' : ''}${w.underline ? ' hero__underline' : ''}`}
                  style={{ '--w': i }}
                >
                  {w.t}
                  {w.underline && (
                    <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                      <path d="M3 12C50 4 130 2 197 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
                {i < WORDS.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className="hero__lead hero-in" style={{ '--in': 1 }}>
            {HERO_LEAD}
          </p>
          <div className="hero__actions hero-in" style={{ '--in': 2 }}>
            <Button to={ROUTES.contact} size="lg" className="hero__cta">
              Get a free quote
              <Icon name="ArrowRight" size={18} />
            </Button>
            <Button href={SITE.whatsappHref} variant="secondary" size="lg" className="hero__wa" target="_blank" rel="noopener noreferrer">
              <Icon name="WhatsappLogo" size={20} />
              Chat on WhatsApp
            </Button>
          </div>
          <ul className="hero__points hero-in" style={{ '--in': 3 }}>
            {POINTS.map((p) => (
              <li key={p}>
                <Icon name="CheckCircle" size={18} />
                {p}
              </li>
            ))}
          </ul>
          <ul className="hero__rating hero-in" style={{ '--in': 4 }} aria-label="Client ratings">
            {RATINGS.map((r) => (
              <li key={r.label}>
                {r.label.includes('Google') && <GoogleMark size={20} />}
                {/* IndiaMART's own mark, cut from its app icon (owner, 7 Dec 2026) */}
                {r.label.includes('IndiaMART') && <img className="g-mark" src="/brand/indiamart-mark.webp" alt="" width={21} height={20} />}
                <strong>{r.value}</strong>
                <Stars rating={r.stars} size={16} />
                <span>{r.label.replace('Rating on ', '')}</span>
                <span className="sr-only">{` rating, ${r.value} out of 5`}</span>
              </li>
            ))}
          </ul>
        </div>
        {visual}
      </div>
      <a href="#services" className="hero__scroll" aria-label="Scroll to the next section">
        <span className="hero__mouse" aria-hidden="true" />
      </a>
    </section>
  )
}
