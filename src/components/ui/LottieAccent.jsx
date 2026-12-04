import { useEffect, useRef } from 'react'

// Small looping Lottie animation (src/assets/lottie/<name>.json, drawn for
// this site). The player and the animation load only after the page has
// finished loading, so they never delay the hero picture. Under
// prefers-reduced-motion the animation shows one still frame. It pauses when
// it scrolls out of view.
const files = import.meta.glob('../../assets/lottie/*.json', { import: 'default' })

export default function LottieAccent({ name, className = '' }) {
  const box = useRef(null)

  useEffect(() => {
    const load = files[`../../assets/lottie/${name}.json`]
    if (!load || !box.current) return undefined
    let anim
    let io
    let cancelled = false
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const start = async () => {
      const [{ default: lottie }, data] = await Promise.all([import('lottie-web/build/player/lottie_light'), load()])
      if (cancelled || !box.current) return
      anim = lottie.loadAnimation({ container: box.current, renderer: 'svg', loop: !still, autoplay: false, animationData: data })
      if (still) {
        anim.goToAndStop(60, true)
        return
      }
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause()))
      io.observe(box.current)
    }

    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200))
    const later = () => idle(() => start())
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', later)
      io?.disconnect()
      anim?.destroy()
    }
  }, [name])

  return <span ref={box} className={className} aria-hidden="true" />
}
