import Icon from '../ui/Icon'
import LottieAccent from '../ui/LottieAccent'
import { HERO_CHIPS, HERO_SCREEN } from '../../data/hero'

// Right column of the 'laptop' hero option: a laptop drawn in CSS whose screen
// shows a small Coding Media page listing our services, with fact chips and a
// small Lottie animation floating around it (same style as the service page
// heroes). Built in HTML so the screen stays sharp at any size. Motion stops
// under prefers-reduced-motion.
const label = `Laptop showing the Coding Media website with our services: ${HERO_SCREEN.services.map((s) => s.label).join(', ')}`

export default function HeroLaptop() {
  return (
    <div className="hero__visual hl" role="img" aria-label={label}>
      <div className="hl__glow" aria-hidden="true" />
      <div className="hl__laptop" aria-hidden="true">
        <div className="hl__lid">
          <div className="hl__screen">
            <div className="hl__bar">
              <img src="/brand/coding-media-mark.webp" alt="" width="18" height="18" />
              <strong>Coding Media</strong>
              <span className="hl__nav">
                <i />
                <i />
                <i />
              </span>
              <span className="hl__btn">Get a quote</span>
            </div>
            <div className="hl__head">
              <p className="hl__title">{HERO_SCREEN.title}</p>
              <span className="hl__line" />
              <span className="hl__line hl__line--short" />
            </div>
            <ul className="hl__tiles">
              {HERO_SCREEN.services.map((s, i) => (
                <li key={s.label} className="hl__tile" style={{ '--i': i }}>
                  <span className="hl__tile-icon">
                    <Icon name={s.icon} size={14} />
                  </span>
                  <span className="hl__tile-name">{s.label}</span>
                  <span className="hl__line" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hl__base" />
      </div>

      <span className="hl__bubble" aria-hidden="true">
        <Icon name="ChatCircleDots" size={30} />
      </span>
      <LottieAccent name="web" className="hl__lottie" />

      <ul className="hl__chips" aria-hidden="true">
        {HERO_CHIPS.map((c, i) => (
          <li key={c.text} className={`hl__chip hl__chip--${i + 1}`}>
            <span className="hl__chip-icon">
              <Icon name={c.icon} size={14} />
            </span>
            {c.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
