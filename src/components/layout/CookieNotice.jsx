import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../data/site'

// Cookie notice (4 Dec 2026). The site sets no tracking or advertising cookies
// (see src/data/legal.js), so this is a notice with one button, not a consent
// form. If analytics or ad tags are ever added, they must wait for consent and
// this notice must offer Accept and Reject.
const KEY = 'cm-cookie-notice'

export default function CookieNotice() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true)
    } catch {
      // Storage blocked: skip the notice rather than show it on every page.
    }
  }, [])

  if (!show) return null

  const close = () => {
    try {
      localStorage.setItem(KEY, new Date().toISOString().slice(0, 10))
    } catch {
      // ignore
    }
    setShow(false)
  }

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>
        We use no advertising or tracking cookies. Your browser keeps a few small files so pages load faster, and
        Google may set cookies when our reviews load.{' '}
        <Link to={ROUTES.cookies}>Cookie Policy</Link>
      </p>
      <button type="button" className="btn btn--primary cookie-notice__btn" onClick={close}>
        OK
      </button>
    </div>
  )
}
