import { Suspense, useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CookieNotice from './CookieNotice'
import MobileBar from './MobileBar'
import { registerWebMcpTools } from '../../lib/webmcp'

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
        target.scrollIntoView({ behavior: 'instant' })
        return
      }
    }
    // Jump straight to the top on a page change. The page-wide smooth scroll
    // in base.css is for in-page links only (owner, 6 Dec 2026).
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
}

export default function Layout() {
  useRouteHousekeeping()
  // WebMCP tools for in-browser AI agents (src/lib/webmcp.js); no-op elsewhere.
  useEffect(() => registerWebMcpTools(), [])
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {/* Pages other than the homepage are lazy chunks (App.jsx). */}
        <Suspense fallback={<div className="page-loading" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
      <CookieNotice />
    </>
  )
}
