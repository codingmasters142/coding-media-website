import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { GoogleMark, Stars } from '../ui/GoogleRating'
import { useGooglePlace } from '../../lib/googlePlace'

// Real reviews from Coding Media's Google Business Profile (up to 5, as the
// Places API returns them). The whole section stays hidden until they load.
export default function GoogleReviews() {
  const data = useGooglePlace()
  const reviews = data?.reviews?.filter((r) => r.text) ?? []
  if (!data || reviews.length === 0) return null

  const rating = Number(data.rating).toFixed(1)
  const count = data.count ? Number(data.count).toLocaleString('en-IN') : null

  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="reviews-title" className="section-head__title">
            Coding Media Reviews on <span className="text-accent">Google</span>
          </h2>
          <p className="section-head__desc">What our clients wrote about us on our Google Business Profile.</p>
        </Reveal>

        <Reveal className="reviews__summary">
          <GoogleMark size={34} />
          <div>
            <div className="reviews__score">
              <strong>{rating}</strong>
              <Stars rating={data.rating} size={22} />
            </div>
            {count && <span className="reviews__count">Based on {count} Google reviews</span>}
          </div>
          <a className="btn btn--secondary btn--sm reviews__all" href={data.url} target="_blank" rel="noopener noreferrer">
            See all reviews
            <Icon name="ArrowUpRight" size={16} />
          </a>
        </Reveal>

        <Reveal as="ul" className="reviews__grid stagger">
          {reviews.map((r) => (
            <li key={`${r.author}-${r.when}`} className="review-card">
              <div className="review-card__head">
                {r.photo ? (
                  <img className="review-card__avatar" src={r.photo} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <span className="review-card__avatar review-card__avatar--letter" aria-hidden="true">
                    {r.author.charAt(0)}
                  </span>
                )}
                <div className="review-card__who">
                  {r.authorUrl ? (
                    <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="review-card__name">
                      {r.author}
                    </a>
                  ) : (
                    <span className="review-card__name">{r.author}</span>
                  )}
                  <span className="review-card__when">{r.when}</span>
                </div>
                <GoogleMark size={20} />
              </div>
              <Stars rating={r.rating} size={16} />
              <span className="sr-only">Rated {r.rating} out of 5</span>
              <p className="review-card__text">{r.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
