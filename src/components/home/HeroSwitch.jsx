import { useLocation } from 'react-router-dom'
import Hero from './Hero'
import HeroCentered from './HeroCentered'
import { HERO_VARIANT } from '../../data/hero'

// Picks the hero design: ?hero=classic or ?hero=centered in the address wins,
// otherwise HERO_VARIANT in src/data/hero.js.
export default function HeroSwitch() {
  const { search } = useLocation()
  const fromUrl = new URLSearchParams(search).get('hero')
  const variant = fromUrl === 'classic' || fromUrl === 'centered' ? fromUrl : HERO_VARIANT
  return variant === 'centered' ? <HeroCentered /> : <Hero />
}
