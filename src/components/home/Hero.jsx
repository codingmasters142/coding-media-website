import { useEffect, useRef } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import HeroVisual from './HeroVisual'
import { ROUTES, SITE } from '../../data/site'
import { HERO_POINTS as POINTS, HERO_WORDS as WORDS } from '../../data/hero'

const canAnimate = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  const heroRef = useRef(null)
  const magnetRef = useRef(null)

  // Cursor parallax: writes --mx / --my (-1 to 1) on the hero. CSS moves the
  // panel, photo and badges by different amounts. Mouse only, never on touch.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || !canAnimate()) return undefined
    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect()
        hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    const onLeave = () => {
      hero.style.setProperty('--mx', 0)
      hero.style.setProperty('--my', 0)
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Magnetic main button: it leans a little towards the cursor.
  const onMagnetMove = (e) => {
    const el = magnetRef.current
    if (!el || !canAnimate()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * 0.25
    const y = (e.clientY - r.top - r.height / 2) * 0.35
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onMagnetLeave = () => {
    if (magnetRef.current) magnetRef.current.style.transform = ''
  }

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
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
            Coding Media is a website development, digital marketing and catalog design company in Jaipur,
            working with businesses across India since 2017. We use AI tools, and our own designers and developers
            check every piece of work.
          </p>
          <div className="hero__actions hero-in" style={{ '--in': 2 }}>
            <span className="hero__magnet" ref={magnetRef} onPointerMove={onMagnetMove} onPointerLeave={onMagnetLeave}>
              <Button to={ROUTES.contact} size="lg" className="hero__cta">
                Free Quote
                <Icon name="ArrowRight" size={18} />
              </Button>
            </span>
            <Button href={SITE.whatsappHref} variant="secondary" size="lg" className="hero__wa" target="_blank" rel="noopener noreferrer">
              <Icon name="WhatsappLogo" size={20} />
              WhatsApp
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
        </div>
        <HeroVisual />
      </div>
      <a href="#clients-title" className="hero__scroll" aria-label="Scroll to the next section">
        <span className="hero__mouse" aria-hidden="true" />
      </a>
    </section>
  )
}
