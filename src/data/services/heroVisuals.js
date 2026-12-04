// Hero pictures for the service pages (src/pages/ServiceDetailPage.jsx).
// Images live in public/brand/service-heroes/<id>.webp (1120x896) and
// <id>-640.webp (640x512). Where and how each picture was made, and its
// licence, is listed in docs/ASSET_SOURCES.md. Pages without an entry keep
// the drawn card (HeroArt).
//
// lottie: which small animation (src/assets/lottie/<name>.json) plays in the
// corner of the picture. Defaults to the page's group.

const h = (id, alt, extra = {}) => ({
  src: `/brand/service-heroes/${id}.webp`,
  srcSmall: `/brand/service-heroes/${id}-640.webp`,
  width: 1120,
  height: 896,
  alt,
  ...extra,
})

export const HERO_VISUALS = {
  'label-design': h('label-design', 'One Mint mouth freshener sachets with label design by Coding Media', { lottie: 'design' }),
  'hospital-website': h('hospital-website', 'Sample hospital website on a laptop and phone, with department cards and an appointment booking calendar'),
  seo: h('seo', 'Laptop showing a top search result next to an organic traffic graph and a map listing card'),
  'whatsapp-ai-agent': h('whatsapp-ai-agent', 'Phone showing a WhatsApp AI agent answering a customer about price and delivery, with an order confirmed card'),
}

export const LOTTIE_FOR_GROUP = {
  design: 'design',
  web: 'web',
  ecommerce: 'ecommerce',
  marketing: 'marketing',
  ai: 'ai',
  uiux: 'uiux',
}

export function heroVisualFor(s) {
  const v = HERO_VISUALS[s.id]
  if (!v) return null
  const lottie = v.lottie || (s.id === 'video-editing' ? 'video' : LOTTIE_FOR_GROUP[s.group] || 'design')
  return { ...v, lottie }
}
