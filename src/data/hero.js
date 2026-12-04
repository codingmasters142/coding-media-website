// Shared hero content, used by both hero designs.
//
// Which hero the homepage shows:
//   'classic'  – headline on the left, blue panel with the photo on the right
//   'centered' – large centred headline with the photo on a wide blue stage below
// You can also preview either one without editing this file by adding
// ?hero=classic or ?hero=centered to the homepage address.
export const HERO_VARIANT = 'classic'

export const HERO_POINTS = ['Website development', 'Catalog & graphic design', 'SEO, GEO & AI agents']

// Intro under the H1 (4 Dec 2026). No prices or delivery times on the homepage (owner).
export const HERO_LEAD =
  'Coding Media builds business websites, designs product catalogs, runs SEO and GEO, and sets up AI agents for companies in Jaipur and across India.'

// Homepage title and description (also in index.html for crawlers).
export const HOME_SEO = {
  title: 'Website & Digital Marketing Company in Jaipur | Coding Media',
  description:
    'Jaipur company for website development, catalog and graphic design, SEO, GEO and AI agents. Working with 100+ clients across India since 2017. Get a free quote.',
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

