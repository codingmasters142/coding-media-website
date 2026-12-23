import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../data/site'
import { COOKIE_SETTINGS_EVENT, readChoice, saveChoice, startAnalytics } from '../../lib/analytics'

// Cookie notice (4 Dec 2026; Accept and Reject since 23 Dec 2026, when Google
// Analytics was added). Google Analytics loads only after Accept. The two
// buttons are the same size and one tap each. The page stays usable while the
// notice is open. "Cookie settings" in the footer opens it again.
export default function CookieNotice() {
  const [show, setShow] = useState(false)
  const [current, setCurrent] = useState(null)
  const titleRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    const choice = readChoice()
    if (choice === 'accepted') startAnalytics()
    if (!choice) setShow(true)

    const reopen = () => {
      openerRef.current = document.activeElement
      setCurrent(readChoice())
      setShow(true)
      requestAnimationFrame(() => titleRef.current?.focus())
    }
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  if (!show) return null

  const choose = (choice) => () => {
    saveChoice(choice)
    setShow(false)
    openerRef.current?.focus({ preventScroll: true })
    openerRef.current = null
  }

  return (
    <section className="cookie-notice" aria-labelledby="cookie-notice-title">
      <h2 id="cookie-notice-title" className="cookie-notice__title" ref={titleRef} tabIndex={-1}>
        Can we use analytics cookies?
      </h2>
      <p>
        Google Analytics cookies show us which pages people visit, so we can improve the site. We do not use
        advertising cookies. <Link to={ROUTES.cookies}>Cookie Policy</Link>
      </p>
      {current && <p className="cookie-notice__current">Your current choice: {current}.</p>}
      <div className="cookie-notice__actions">
        <button type="button" className="btn btn--md btn--primary" onClick={choose('accepted')}>
          Accept
        </button>
        <button type="button" className="btn btn--md btn--secondary" onClick={choose('rejected')}>
          Reject
        </button>
      </div>
    </section>
  )
}
