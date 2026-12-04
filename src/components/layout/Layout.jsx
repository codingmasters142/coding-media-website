import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CookieNotice from './CookieNotice'

// Keeps the live site's trailing-slash URLs, handles scroll on navigation and
// renders the shared header/footer.
function useRouteHousekeeping() {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (pathname !== '/' && !pathname.endsWith('/')) {
      navigate(`${pathname}/${search}${hash}`, { replace: true })
    }
  }, [pathname, search, hash, navigate])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

export default function Layout() {
  useRouteHousekeeping()
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
    </>
  )
}
