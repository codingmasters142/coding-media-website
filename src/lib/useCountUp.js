import { useEffect, useState } from 'react'

// Counts from 0 up to `target` after `delay` ms (ease-out, 1.4 s). Shows the
// final number straight away under prefers-reduced-motion.
export default function useCountUp(target, delay) {
  const [n, setN] = useState(target ?? 0)
  useEffect(() => {
    if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame = 0
    let start = 0
    const duration = 1400
    const tick = (t) => {
      if (!start) start = t
      const p = Math.min(1, (t - start) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    const timer = setTimeout(() => {
      setN(0)
      frame = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, delay])
  return n
}
