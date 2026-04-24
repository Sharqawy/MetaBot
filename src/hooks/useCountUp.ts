import { useEffect, useRef, useState } from 'react'

interface UseCountUpOptions {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
}

export function useCountUp({
  end,
  duration = 2,
  suffix = '',
  prefix = '',
  decimals = 0,
}: UseCountUpOptions) {
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            const prefersReducedMotion = window.matchMedia(
              '(prefers-reduced-motion: reduce)'
            ).matches

            if (prefersReducedMotion) {
              setCount(end)
              return
            }

            const startTime = performance.now()
            const animate = (currentTime: number) => {
              const elapsed = (currentTime - startTime) / 1000
              const progress = Math.min(elapsed / duration, 1)
              const eased = progress
              const current = eased * end
              setCount(current)

              if (progress < 1) {
                requestAnimationFrame(animate)
              }
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration, hasAnimated])

  const formatted = decimals > 0
    ? count.toFixed(decimals)
    : Math.floor(count).toLocaleString()

  return { ref, display: `${prefix}${formatted}${suffix}` }
}
