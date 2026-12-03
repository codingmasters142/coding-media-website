import { useEffect, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { ROUTES } from '../../data/site'

// Facts confirmed by the business only (see CLAUDE.md). No invented numbers.
// `count` values count up once when the section scrolls into view.
const FACTS = [
  { value: '2017', label: 'Working with businesses since' },
  { count: 10, suffix: 'Yrs', label: 'Team experience' },
  { count: 100, suffix: '+', label: 'Clients served' },
  { value: 'Jaipur', label: 'Based here, working across India' },
]

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

function CountUp({ to, start }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to)
      return undefined
    }
    let frame = 0
    let t0 = 0
    const tick = (t) => {
      if (!t0) t0 = t
      const p = Math.min(1, (t - t0) / 1400)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to, start])
  return n
}

export default function About() {
  const factsRef = useRef(null)
  const inView = useInView(factsRef)

  return (
    <section className="section section--tint about" aria-labelledby="about-title">
      {/* Brand motion: shapes from the logo diamond turning and morphing, and
          clouds drifting over the Jaipur skyline. Decorative only. */}
      <div className="about__motion" aria-hidden="true">
        <span className="am-blob" />
        <span className="am-ring" />
        <span className="am-orbit">
          <span className="am-dot" />
        </span>
        <span className="am-diamond am-diamond--outline" />
        <span className="am-diamond am-diamond--solid" />
        <span className="am-diamond am-diamond--small" />
        <span className="am-cloud am-cloud--1" />
        <span className="am-cloud am-cloud--2" />
      </div>
      <div className="container about__inner">
        <Reveal className="about__copy">
          <div className="section-head section-head--left">
            <h2 id="about-title" className="section-head__title">
              About <span className="text-accent">Coding Media</span>
            </h2>
            <p className="section-head__desc">A digital agency in Jaipur, Rajasthan, working with businesses across India since 2017.</p>
          </div>
          <p className="about__text">
            We build websites, run digital marketing and design brand material for businesses in Jaipur and
            across India. We use AI tools to work faster, and our own designers and developers check every
            piece of work before it goes to you.
          </p>
          <Button to={ROUTES.about} className="about__btn">
            About Us
            <Icon name="ArrowRight" size={18} />
          </Button>
        </Reveal>

        <ul className="about__facts" ref={factsRef}>
          {FACTS.map((f, i) => (
            <li key={f.label} className={`about-fact${inView ? ' is-in' : ''}`} style={{ '--i': i }}>
              <strong className="about-fact__value">
                {f.count ? (
                  <>
                    <span className="sr-only">
                      {f.count}
                      {f.suffix}
                    </span>
                    <span aria-hidden="true">
                      <CountUp to={f.count} start={inView} />
                      <span className={`about-fact__suffix${f.suffix === '+' ? ' about-fact__suffix--plus' : ''}`}>{f.suffix}</span>
                    </span>
                  </>
                ) : (
                  f.value
                )}
              </strong>
              <span className="about-fact__label">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
