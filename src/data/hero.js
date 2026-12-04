// Shared hero content, used by both hero designs.
//
// Which hero the homepage shows:
//   'classic'  – headline on the left, blue panel with the photo on the right
//   'centered' – large centred headline with the photo on a wide blue stage below
//   'laptop'   – same left column as classic, with a laptop on the right whose
//                screen lists our services (HERO_SCREEN below)
// You can also preview any of them without editing this file by adding
// ?hero=classic, ?hero=centered or ?hero=laptop to the homepage address.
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


// What the laptop screen shows in the 'laptop' hero (4 Dec 2026). Service
// names only: no prices or delivery times on the homepage (owner).
export const HERO_SCREEN = {
  title: 'Grow your business online',
  services: [
    { icon: 'Code', label: 'Website Development' },
    { icon: 'PaintBrush', label: 'Catalog & Graphic Design' },
    { icon: 'TrendUp', label: 'SEO & GEO' },
    { icon: 'Robot', label: 'AI Agents' },
  ],
}

// Floating chips around the laptop. Facts already on the site only.
export const HERO_CHIPS = [
  { icon: 'UsersThree', text: "10 Years' Experience" },
  { icon: 'Handshake', text: '100+ Clients' },
  { icon: 'CalendarCheck', text: 'Since 2017' },
  { icon: 'MapPin', text: 'Based in Jaipur' },
]
