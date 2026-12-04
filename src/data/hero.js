// Shared hero content, used by both hero designs.
//
// Which hero the homepage shows:
//   'classic'  – headline on the left, blue panel with the photo on the right
//   'centered' – large centred headline with the photo on a wide blue stage below
// You can also preview either one without editing this file by adding
// ?hero=classic or ?hero=centered to the homepage address.
export const HERO_VARIANT = 'classic'

export const HERO_POINTS = ['Websites from ₹20,000', 'Catalog design from ₹799', 'SEO & GEO from ₹15,000/month']

// Intro under the H1 (4 Dec 2026): who we are, what we do, where, price and time.
export const HERO_LEAD =
  'Coding Media builds business websites, designs product catalogs, runs SEO and GEO, and sets up AI agents for companies in Jaipur and across India. Websites start at ₹20,000, and simple projects are ready in 1 week.'

// Homepage title and description (also in index.html for crawlers).
export const HOME_SEO = {
  title: 'Website & Digital Marketing Company in Jaipur | Coding Media',
  description:
    'Jaipur company for websites from ₹20,000, catalog design from ₹799, SEO & GEO from ₹15,000/month and AI agents. 100+ clients since 2017. Get a free quote.',
}

// Headline split into words so each one rises in on load.
export const HERO_WORDS = [
  { t: 'Website', accent: true },
  { t: 'Development', accent: true },
  { t: '&' },
  { t: 'Digital' },
  { t: 'Marketing' },
  { t: 'Company' },
  { t: 'in' },
  { t: 'Jaipur', accent: true, underline: true },
]

