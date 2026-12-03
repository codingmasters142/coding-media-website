import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { ROUTES } from '../../data/site'

// Second "hero-style" band that sits under the main hero. Soft grey stage,
// large left headline, and a sculpted white dish drawn in CSS with two blue
// orbs drifting around it. The dish floats and tilts slowly and leans toward
// the cursor. All motion stops under prefers-reduced-motion.
export default function StudioShowcase() {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--sx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty('--sy', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--sx', 0)
    ref.current?.style.setProperty('--sy', 0)
  }

  return (
    <section
      ref={ref}
      className="studio section section--tint"
      aria-labelledby="studio-title"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="container studio__inner">
        <div className="studio__copy">
          <h2 id="studio-title" className="studio__title">
            A Jaipur studio for design, websites and marketing
          </h2>
          <p className="studio__desc">
            We design catalogs and packaging, build fast websites and run the ads and SEO that bring in enquiries. One
            team handles all of it.
          </p>
          <div className="studio__actions">
            <Button to={ROUTES.contact} size="lg">
              Start a Project
              <Icon name="ArrowRight" size={18} />
            </Button>
            <Link className="studio__link" to={ROUTES.services}>
              See what we do
            </Link>
          </div>
        </div>

        <div className="studio__art" aria-hidden="true">
          <div className="studio__shadow" />
          <div className="studio__float">
            <div className="studio__dish">
              <span className="studio__body" />
              <span className="studio__face" />
              <span className="studio__rim" />
            </div>
          </div>
          <span className="studio__orb studio__orb--big" />
          <span className="studio__orb studio__orb--small" />
          <span className="studio__orb studio__orb--dot" />
        </div>
      </div>
    </section>
  )
}
