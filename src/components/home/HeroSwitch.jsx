import { useLocation } from 'react-router-dom'
import Hero from './Hero'
import HeroCentered from './HeroCentered'
import HeroLaptop from './HeroLaptop'
import { HERO_VARIANT } from '../../data/hero'

const VARIANTS = ['classic', 'centered', 'laptop']

// Picks the hero design: ?hero=classic, ?hero=centered or ?hero=laptop in the
// address wins, otherwise HERO_VARIANT in src/data/hero.js.
export default function HeroSwitch() {
  const { search } = useLocation()
  const fromUrl = new URLSearchParams(search).get('hero')
  const variant = VARIANTS.includes(fromUrl) ? fromUrl : HERO_VARIANT
  if (variant === 'centered') return <HeroCentered />
  if (variant === 'laptop') return <Hero visual={<HeroLaptop />} />
  return <Hero />
}
