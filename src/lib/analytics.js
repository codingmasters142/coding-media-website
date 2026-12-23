// Google Analytics 4, loaded only after the visitor presses Accept in the
// cookie notice (CookieNotice.jsx, 23 Dec 2026). Before that, and after
// Reject, no request goes to Google Analytics and no _ga cookie is set.
// GA4 enhanced measurement counts in-app route changes as page views.
const GA_ID = 'G-PWTN1SKZPH' // owner's property, 21 Dec 2026
const KEY = 'cm-cookie-choice'
const OLD_KEY = 'cm-cookie-notice' // the notice before 23 Dec 2026, OK button only
const ASK_AGAIN_MS = 365 * 24 * 60 * 60 * 1000

export const COOKIE_SETTINGS_EVENT = 'cm:cookie-settings'
export const openCookieSettings = () => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))

// 'accepted', 'rejected' or null (not asked yet, or asked over a year ago).
export function readChoice() {
  try {
    const { choice, at } = JSON.parse(localStorage.getItem(KEY)) || {}
    const valid = choice === 'accepted' || choice === 'rejected'
    return valid && Date.now() - at < ASK_AGAIN_MS ? choice : null
  } catch {
    return null
  }
}

export function saveChoice(choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }))
    localStorage.removeItem(OLD_KEY)
  } catch {
    // Storage blocked: the choice lasts until the page is closed.
  }
  if (choice === 'accepted') startAnalytics()
  else stopAnalytics()
}

export function startAnalytics() {
  window[`ga-disable-${GA_ID}`] = false
  if (document.getElementById('ga4')) return
  window.dataLayer = window.dataLayer || []
  // Google's tag reads the arguments object itself, not an array.
  function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  // Visitor counts only: advertising storage and ad features stay off, as the
  // Cookie Policy says.
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  gtag('js', new Date())
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.id = 'ga4'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

function stopAnalytics() {
  window[`ga-disable-${GA_ID}`] = true
  const names = document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^_ga(_|$)/.test(n))
  const host = window.location.hostname.replace(/^www\./, '')
  for (const name of names) {
    for (const domain of ['', `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}
