import { Link } from 'react-router-dom'
import LOCATION_LINKS from '../../data/locationLinks.json'

// Links from a service page to the location pages that list it as related
// (content audit, 11 Dec 2026: no service page linked to a location page).
// Data from scripts/gen-service-nav.mjs, built from src/data/locations.js.
export default function LocationLinks({ id }) {
  const links = LOCATION_LINKS[id]
  if (!links?.length) return null
  return (
    <div className="cd-locs">
      <h3 className="cd-locs__title">This service in your city</h3>
      <p className="cd-locs__text">We work online with businesses across India. These pages cover what buyers in each city and trade ask for.</p>
      <ul className="cd-locs__list">
        {links.map((l) => (
          <li key={l.path}>
            <Link to={l.path}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
