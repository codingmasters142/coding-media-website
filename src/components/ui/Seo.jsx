import { useEffect } from 'react'
import { SITE } from '../../data/site'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

// Updates the tags already present in index.html, so each route has its own title,
// description, canonical and Open Graph values without duplicate tags.
// Note: this runs client-side. See docs/SEO_GUIDELINES.md on prerendering.
// Site-wide share image from index.html; a page can pass its own image and alt.
const DEFAULT_IMAGE = '/og-brand-3.png'
const DEFAULT_IMAGE_ALT = 'Coding Media logo: AI agent development, website development, catalog design and packaging design'

export default function Seo({ title, description, path = '/', robots = 'index, follow', image = DEFAULT_IMAGE, imageAlt = DEFAULT_IMAGE_ALT }) {
  useEffect(() => {
    const url = `${SITE.url}${path}`
    const imageUrl = `${SITE.url}${image}`
    // Static JSON-LD written by scripts/prerender-head.mjs; the page renders its own.
    document.getElementById('ld-static-page')?.remove()
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[name="robots"]', 'content', robots)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('meta[property="og:image"]', 'content', imageUrl)
    setMeta('meta[property="og:image:alt"]', 'content', imageAlt)
    setMeta('meta[name="twitter:image"]', 'content', imageUrl)
    setMeta('meta[name="twitter:image:alt"]', 'content', imageAlt)
  }, [title, description, path, robots, image, imageAlt])

  return null
}
