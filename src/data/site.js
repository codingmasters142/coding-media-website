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
  // Web3Forms access key (public by design: it only lets forms post to the
  // owner's inbox). While null, enquiry forms open WhatsApp instead of emailing.
  formKey: null,
  // Not yet supplied by the business. Do not fill with guesses.
  streetAddress: null,
  logo: '/brand/coding-media-logo.webp',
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
  // The old /our-services/ hub page was removed; Services is now a header
  // dropdown and links point to the services section on the home page.
  services: '/#services',
  servicesHub: '/our-services/', // redirects to `services`
  about: '/about-us/',
  careers: '/careers/',
  contact: '/contact-us/',
  blog: '/blog/', // new page, not on the old site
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
  { label: 'About Us', to: ROUTES.about },
  { label: 'Blogs', to: ROUTES.blog },
  { label: 'Contact Us', to: ROUTES.contact },
]
