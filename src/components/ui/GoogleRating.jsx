import { useGooglePlace } from '../../lib/googlePlace'

// Google "G" mark, flat SVG in Google's own colours.
export function GoogleMark({ size = 22 }) {
  return (
    <svg className="g-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  )
}

// Five stars filled to the exact rating (CSS mask in base.css).
export function Stars({ rating, size = 18 }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100))
  return (
    <span className="g-stars" style={{ '--s': `${size}px` }} aria-hidden="true">
      <span className="g-stars__fill" style={{ width: `${pct}%` }} />
    </span>
  )
}

// Live Google rating badge. Hidden until real data arrives.
export default function GoogleRating({ className = '' }) {
  const data = useGooglePlace()
  if (!data) return null

  const rating = Number(data.rating).toFixed(1)
  const count = data.count ? Number(data.count).toLocaleString('en-IN') : null
  const label = `Rated ${rating} out of 5 on Google${count ? ` from ${count} reviews` : ''}`

  return (
    <a
      className={`g-rating ${className}`.trim()}
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}. Opens Google in a new tab.`}
    >
      <GoogleMark />
      <span className="g-rating__score">{rating}</span>
      <Stars rating={data.rating} />
      {count && <span className="g-rating__count">{count} Google reviews</span>}
    </a>
  )
}
