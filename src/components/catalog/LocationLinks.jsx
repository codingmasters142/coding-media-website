import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import LOCATION_LINKS from '../../data/locationLinks.json'

// Cities shown before "See more" (owner, 18 Dec 2026).
const SHOWN = 6

// Links from a service page to the location pages that list it as related
// (content audit, 11 Dec 2026: no service page linked to a location page).
// Data from scripts/gen-service-nav.mjs, built from src/data/locations.js.
// All links stay in the HTML so crawlers see them; the rest are hidden with
// CSS until "See more" is pressed.
export default function LocationLinks({ id }) {
  const [open, setOpen] = useState(false)
  const links = LOCATION_LINKS[id]
  if (!links?.length) return null
  const extra = links.length > SHOWN
  return (
    <div className="cd-locs">
      <h3 className="cd-locs__title">This service in your city</h3>
      <p className="cd-locs__text">We work online with businesses across India. These pages cover what buyers in each city and trade ask for.</p>
      <ul id={`cd-locs-${id}`} className={`cd-locs__list${open ? ' is-open' : ''}`}>
        {links.map((l, i) => (
          <li key={l.path} className={i >= SHOWN ? 'cd-locs__more' : undefined}>
            <Link to={l.path}>{l.label}</Link>
          </li>
        ))}
      </ul>
      {extra && (
        <Button
          variant="secondary"
          className="cd-locs__toggle"
          type="button"
          aria-expanded={open}
          aria-controls={`cd-locs-${id}`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'See fewer' : `See more (${links.length - SHOWN})`}
        </Button>
      )}
    </div>
  )
}
