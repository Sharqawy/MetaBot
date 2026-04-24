import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  triggerOptions?: ScrollTrigger.Vars
  stagger?: number
  childrenSelector?: string
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      gsap.set(el.children.length > 0 && options.childrenSelector
        ? el.querySelectorAll(options.childrenSelector)
        : el, { opacity: 1, x: 0, y: 0, scale: 1 })
      return
    }

    const defaultFrom = { opacity: 0, y: 40 }
    const defaultTo = { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }

    const targets = options.childrenSelector
      ? el.querySelectorAll(options.childrenSelector)
      : el

    const tween = gsap.fromTo(
      targets,
      { ...defaultFrom, ...options.from },
      {
        ...defaultTo,
        ...options.to,
        stagger: options.stagger || 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
          ...options.triggerOptions,
        },
      }
    )

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === el) st.kill()
      })
    }
  }, [])

  return ref
}
