import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'

// Official Coding Media logo (from codingmedia.in). The light version is the same
// file turned white with CSS for dark backgrounds.
export default function Wordmark({ tone = 'dark' }) {
  return (
    <Link to="/" className={`wordmark wordmark--${tone}`} aria-label="Coding Media home">
      <img src={SITE.logo} alt="Coding Media" width="480" height="108" className="wordmark__logo" />
    </Link>
  )
}
