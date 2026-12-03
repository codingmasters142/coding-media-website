import Button from '../ui/Button'
import Icon from '../ui/Icon'
import useCountUp from '../../lib/useCountUp'
import { ROUTES, SITE } from '../../data/site'
import { HERO_POINTS, HERO_WORDS } from '../../data/hero'

// Second hero design: big centred headline on white, then a wide blue
// "stage" with the man photo rising out of it and fact badges on both sides.
// Same content and photo as the classic hero. Motion stops under
// prefers-reduced-motion.
function StageBadge({ icon, count, text, className, index }) {
  const n = useCountUp(count, 700 + index * 150)
  return (
    <li className={`hc-badge ${className}`} style={{ '--in': index }}>
      <span className="hc-badge__icon">
        <Icon name={icon} size={18} />
      </span>
      <span className="sr-only">{text(count)}</span>
      <span aria-hidden="true">{text(n)}</span>
    </li>
  )
}

export default function HeroCentered() {
  return (
    <section className="hero-c" aria-labelledby="hero-title">
      <div className="container hero-c__inner">
        <h1 id="hero-title" className="hero-c__title">
          {HERO_WORDS.map((w, i) => (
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
              {i < HERO_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <p className="hero-c__lead hero-in" style={{ '--in': 1 }}>
          Coding Media is a website development, digital marketing and catalog design company in Jaipur, working with
          businesses across India since 2017. We use AI tools, and our own designers and developers check every piece
          of work.
        </p>
        <div className="hero-c__actions hero-in" style={{ '--in': 2 }}>
          <Button to={ROUTES.contact} size="lg">
            Free Quote
            <Icon name="ArrowRight" size={18} />
          </Button>
          <Button href={SITE.whatsappHref} variant="secondary" size="lg" className="hero__wa" target="_blank" rel="noopener noreferrer">
            <Icon name="WhatsappLogo" size={20} />
            WhatsApp
          </Button>
        </div>
      </div>

      <div className="hc-stage">
          <div className="hc-stage__panel" aria-hidden="true">
            <span className="hc-stage__ring hc-stage__ring--1" />
            <span className="hc-stage__ring hc-stage__ring--2" />
            <ul className="hc-stage__points">
              {HERO_POINTS.map((p) => (
                <li key={p}>
                  <Icon name="CheckCircle" size={16} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <img
            className="hc-stage__person"
            src="/brand/hero-man-laptop.webp"
            alt="Man working on a laptop, for Coding Media website and design services in Jaipur"
            width="881"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
          <ul className="hc-stage__badges">
            <StageBadge index={0} icon="UsersThree" count={10} text={(n) => `${n} Years' Experience`} className="hc-badge--a" />
            <StageBadge index={1} icon="Handshake" count={100} text={(n) => `${n}+ Clients`} className="hc-badge--b" />
            <StageBadge index={2} icon="Globe" text={() => 'Global Expertise'} className="hc-badge--c" />
          </ul>
        </div>
      <p className="sr-only">{HERO_POINTS.join(', ')}</p>
    </section>
  )
}
