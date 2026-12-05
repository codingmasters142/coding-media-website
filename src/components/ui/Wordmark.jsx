import { Link } from 'react-router-dom'

// Official Coding Media logo, from the owner's 1536x344 artwork (5 Dec 2026).
// Shown 34px tall: sharp 2x and 3x files so it never looks blurred. The light
// version is the same file turned white with CSS for dark backgrounds.
export default function Wordmark({ tone = 'dark' }) {
  return (
    <Link to="/" className={`wordmark wordmark--${tone}`} aria-label="Coding Media home">
      <img
        src="/brand/coding-media-logo-304.webp"
        srcSet="/brand/coding-media-logo-304.webp 2x, /brand/coding-media-logo-456.webp 3x"
        alt="Coding Media"
        width="152"
        height="34"
        decoding="async"
        className="wordmark__logo"
      />
    </Link>
  )
}
