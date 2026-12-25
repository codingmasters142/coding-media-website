// Verified business facts only. Anything not confirmed by the business stays null
// and is listed in docs/HOMEPAGE_CONTENT_NEEDED.md.
// Christmas trim on the header logo only (owner, 25 Dec 2026). After the
// holidays set this to false, then rebuild and deploy.
export const CHRISTMAS_LOGO = true

export const SITE = {
  name: 'Coding Media',
  url: 'https://codingmedia.in',
  locality: 'Jaipur',
  region: 'Rajasthan',
  country: 'IN',
  countryName: 'India',
  // Target markets (owner, 6 Dec 2026): all of India, with Mumbai, Delhi, Pune
  // and all of Rajasthan as the main targets. No office outside Jaipur.
  serviceAreas: ['Mumbai', 'Delhi', 'Pune', 'Jaipur', 'Rajasthan', 'Pan India'],
  areaServed: [
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'City', name: 'Jaipur' },
    { '@type': 'State', name: 'Rajasthan' },
    { '@type': 'Country', name: 'India' },
  ],
  // Contact details as published on codingmedia.in.
  email: 'codingmediain@gmail.com',
  phone: '+91 83064 71487',
  phoneHref: 'tel:+918306471487',
  // Same number as the published phone; the user should confirm it is on WhatsApp.
  whatsapp: '+91 83064 71487',
  whatsappHref: 'https://wa.me/918306471487',
  // Web3Forms access key (public by design: it only lets forms post to the
  // owner's inbox). While null, enquiry forms open WhatsApp instead of emailing.
  formKey: null,
  // Supplied by the owner, 6 Dec 2026. Shown in the footer and contact
  // section and used in the PostalAddress schema; keep them identical.
  streetAddress: 'Near Nagar Nigam Office, Sanganer',
  postalCode: '302029',
  // Google Business Profile (link from the owner, 6 Dec 2026; same listing as
  // the Place ID in src/lib/googlePlace.js). Used for the address link and hasMap.
  mapsUrl: 'https://www.google.com/maps?cid=9576048912535870108',
  // Owner, 7 Dec 2026: open 10am to 7pm, Monday to Saturday. Shown in the contact section
  // and matched by openingHoursSpecification in index.html; keep them identical.
  hours: 'Monday to Saturday, 10am to 7pm',
  // Owner, 7 Dec 2026: the founder writes the blog posts (byline and Person schema).
  // Owner, 17 Dec 2026: the founder and CEO is Tushar Kumawat (was "Lokesh").
  founder: { name: 'Tushar Kumawat', jobTitle: 'Founder and CEO, Coding Media' },
  logo: '/brand/coding-media-logo.webp',
  // Ratings and delivery record given by the owner (6 Dec 2026), shown in the
  // footer on every page. Visible text only: no AggregateRating schema, as
  // Google ignores self-published ratings for a business's own site.
  trust: [
    { stars: 5, value: '5.0', label: 'Rating on Google' },
    { stars: 4.7, value: '4.7', label: 'Rating on IndiaMART' },
    { icon: 'SealCheck', value: '100%', label: 'Projects delivered' },
    { icon: 'Handshake', value: 'Our goal', label: 'Client satisfaction' },
  ],
  // Official profiles (owner, 4 Dec 2026). Used for the footer icons and
  // the Organization schema sameAs.
  socialProfiles: [
    'https://www.youtube.com/@CodingMediain',
    'https://www.instagram.com/coding_media_/',
    'https://www.linkedin.com/in/coding-media/',
  ],
  // Footer social icons. No Facebook (owner, 4 Dec 2026).
  social: [
    { name: 'YouTube', icon: 'YoutubeLogo', href: 'https://www.youtube.com/@CodingMediain' },
    { name: 'Instagram', icon: 'InstagramLogo', href: 'https://www.instagram.com/coding_media_/' },
    { name: 'LinkedIn', icon: 'LinkedinLogo', href: 'https://www.linkedin.com/in/coding-media/' },
  ],
}

// Paths that exist on the live site and must be preserved exactly (trailing slash).
export const ROUTES = {
  home: '/',
  // Services in the header is a dropdown pointing to the homepage section.
  services: '/#services',
  servicesHub: '/our-services/', // full page (6 Dec 2026), linked from the footer only
  about: '/about-us/',
  careers: '/careers/',
  contact: '/contact-us/',
  locations: '/locations/',
  international: '/international/',
  blog: '/blog/', // new page, not on the old site
  faq: '/faq/', // new page (4 Dec 2026)
  privacy: '/privacy-policy/', // new page (4 Dec 2026)
  terms: '/terms-and-conditions/', // new page (4 Dec 2026)
  cookies: '/cookie-policy/', // new page (4 Dec 2026)
  furnitureWebsites: '/furniture-websites-development/',
  hospitalWebsites: '/hospital-website-development-service/',
  wordpressWebsites: '/wordpress-website-development-service/',
  bookCoverDesign: '/book-cover-design-service/',
  caseStudies: '/case-studies/',
  caseStudy: (slug) => `/case-studies/${slug}/`,
}

// Footer Quick links (owner, 6 Dec 2026): Services opens /our-services/, Case
// Studies and Careers sit here only, no FAQ (it stays in the footer bottom row).
export const FOOTER_LINKS = [
  { label: 'Services', to: ROUTES.servicesHub },
  { label: 'Case Studies', to: ROUTES.caseStudies },
  { label: 'Locations', to: ROUTES.locations },
  // Owner, 18 Dec 2026: the only site-wide link to the /international/ pages.
  { label: 'International', to: ROUTES.international },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Blogs', to: ROUTES.blog },
  { label: 'Contact Us', to: ROUTES.contact },
]

// Header menu (desktop and mobile). Case Studies removed from the header by the owner, 6 Dec 2026.
export const NAV_LINKS = [
  { label: 'Services', to: ROUTES.services },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Blogs', to: ROUTES.blog },
  { label: 'Contact Us', to: ROUTES.contact },
]
