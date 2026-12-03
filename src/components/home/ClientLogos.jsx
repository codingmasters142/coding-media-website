import Reveal from '../ui/Reveal'
import GoogleRating from '../ui/GoogleRating'
import { CLIENTS } from '../../data/clients'

const featuredClients = CLIENTS.slice(0, 23)

// Shared logo grid, also used on the About page so both show the same set.
export function ClientLogoGrid() {
  return (
    <ul className="clients__list">
      {featuredClients.map((client) => (
        <li key={client.logo} className="clients__item">
          <img
            src={client.logo}
            alt={client.name}
            width={client.width}
            height={client.height}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
      <li className="clients__item clients__item--total">
        <strong>100+</strong>
        <span>Clients served</span>
      </li>
    </ul>
  )
}

export default function ClientLogos() {
  return (
    <section className="section clients" aria-labelledby="clients-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="clients-title" className="section-head__title">
            Businesses That <span className="text-accent">Trust Us</span>
          </h2>
          <GoogleRating className="clients__rating" />
        </Reveal>
        <ClientLogoGrid />
      </div>
    </section>
  )
}
