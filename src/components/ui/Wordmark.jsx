import { Link } from 'react-router-dom'

// Official Coding Media logo as one image: the owner's 1536x344 artwork (icon and
// name) with the slogan "Build Digital Trust" under the name (owner, 5 Dec 2026).
// Shown 190px wide with sharp 2x and 3x files so it never looks blurred.
export default function Wordmark({ tone = 'dark' }) {
  return (
    <Link to="/" className={`wordmark wordmark--${tone}`} aria-label="Coding Media home">
      <img
        src="/brand/coding-media-logo-tagline-380.webp"
        srcSet="/brand/coding-media-logo-tagline-380.webp 2x, /brand/coding-media-logo-tagline-570.webp 3x"
        alt="Coding Media, Build Digital Trust"
        width="190"
        height="45"
        decoding="async"
        className="wordmark__logo"
      />
    </Link>
  )
}
