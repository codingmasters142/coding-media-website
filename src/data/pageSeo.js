// Title and description of company pages that keep their SEO text in one place,
// so the page (through <Seo>) and scripts/prerender-head.mjs (static HTML for
// crawlers that do not run JavaScript) always use the same words.
import { ROUTES } from './site'

export const ABOUT_SEO = {
  path: ROUTES.about,
  title: 'About Coding Media | Jaipur Digital Agency Since 2017',
  description:
    'Get to know Coding Media, a Jaipur agency for website development, catalog design and digital marketing, serving businesses across India since 2017.',
}

export const CONTACT_SEO = {
  path: ROUTES.contact,
  title: 'Contact Us | Coding Media Jaipur',
  description:
    'Get a quote for website development, digital marketing or catalog design. Contact Coding Media in Jaipur by WhatsApp, phone or email.',
}

export const CASE_STUDIES_SEO = {
  path: '/case-studies/',
  title: 'Design and Website Case Studies | Coding Media',
  description:
    'Case studies of real brochure, catalog and website projects by Coding Media, with every page of the finished work and what each design had to do.',
}

// Temporary pages (PendingPage) build their text from the page title.
export const pendingSeo = (title, path) => ({
  path,
  title: `${title} | Coding Media`,
  description: `${title} at Coding Media, Jaipur.`,
})
