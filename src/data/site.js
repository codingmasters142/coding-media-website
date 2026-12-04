// Verified business facts only. Anything not confirmed by the business stays null
// and is listed in docs/HOMEPAGE_CONTENT_NEEDED.md.
export const SITE = {
  name: 'Coding Media',
  url: 'https://codingmedia.in',
  locality: 'Jaipur',
  region: 'Rajasthan',
  country: 'IN',
  countryName: 'India',
  serviceAreas: ['Jaipur', 'Delhi', 'Mumbai', 'Pan India'],
  // Contact details as published on codingmedia.in.
  email: 'codingmediain@gmail.com',
  phone: '+91 83064 71487',
  phoneHref: 'tel:+918306471487',
  // Same number as the published phone; the user should confirm it is on WhatsApp.
  whatsapp: '+91 83064 71487',
  whatsappHref: 'https://wa.me/918306471487',
  // Not yet supplied by the business. Do not fill with guesses.
  streetAddress: null,
  logo: '/brand/coding-media-logo.webp',
  socialProfiles: [],
  // Footer social icons. href stays null until the business sends the real
  // profile links; the icon then shows but is not clickable.
  social: [
    { name: 'Facebook', icon: 'FacebookLogo', href: null },
    { name: 'Instagram', icon: 'InstagramLogo', href: null },
    { name: 'LinkedIn', icon: 'LinkedinLogo', href: null },
    { name: 'YouTube', icon: 'YoutubeLogo', href: null },
  ],
}

// Paths that exist on the live site and must be preserved exactly (trailing slash).
export const ROUTES = {
  home: '/',
  // The old /our-services/ hub page was removed; Services is now a header
  // dropdown and links point to the services section on the home page.
  services: '/#services',
  servicesHub: '/our-services/', // redirects to `services`
  about: '/about-us/',
  careers: '/careers/',
  contact: '/contact-us/',
  blog: '/blog/', // new page, not on the old site
  portfolio: '/portfolio/', // new page, not on the old site
  faq: '/faq/', // new page (4 Dec 2026)
  privacy: '/privacy-policy/', // new page (4 Dec 2026)
  terms: '/terms-and-conditions/', // new page (4 Dec 2026)
  cookies: '/cookie-policy/', // new page (4 Dec 2026)
  furnitureWebsites: '/furniture-websites-development/',
  hospitalWebsites: '/hospital-website-development-service/',
  wordpressWebsites: '/wordpress-website-development-service/',
  bookCoverDesign: '/book-cover-design-service/',
  caseStudy: (slug) => `/case-studies/${slug}/`,
}

export const NAV_LINKS = [
  { label: 'Services', to: ROUTES.services },
  { label: 'Portfolio', to: ROUTES.portfolio },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Blogs', to: ROUTES.blog },
  { label: 'Contact Us', to: ROUTES.contact },
]
