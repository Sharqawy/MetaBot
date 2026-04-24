import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const { t, isRTL } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const section = sectionRef.current
    if (!section) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    const imgX = isRTL ? 60 : -60
    if (imageRef.current) {
      tl.fromTo(imageRef.current, { opacity: 0, x: imgX }, { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' })
    }
    if (contentRef.current) {
      const children = contentRef.current.children
      tl.fromTo(children, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }, '-=0.5')
    }

    return () => { tl.kill() }
  }, [isRTL])

  return (
    <section ref={sectionRef} className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isRTL ? 'lg:direction-rtl' : ''}`}>
          {/* Image */}
          <div ref={imageRef} className="relative aspect-square max-lg:aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.1)]">
            <img
              src="/images/about-robot.jpg"
              alt="Meta Bot Factory"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[rgba(14,175,255,0.05)]" />
          </div>

          {/* Content */}
          <div ref={contentRef} className={`${isRTL ? 'text-right' : ''}`}>
            <span className="text-caption text-[#0eafff] block mb-4">{t('about.label')}</span>
            <h2 className={`text-[56px] max-lg:text-[44px] max-md:text-[34px] font-bold uppercase tracking-[0.03em] leading-[1.05] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
              {t('about.heading')}
            </h2>
            <p className={`text-base text-[#b4bcd0] leading-[1.7] mb-4 ${isRTL ? 'leading-[1.8]' : ''}`}>
              {t('about.p1')}
            </p>
            <p className={`text-base text-[#b4bcd0] leading-[1.7] mb-8 ${isRTL ? 'leading-[1.8]' : ''}`}>
              {t('about.p2')}
            </p>
            <Link
              to="/about"
              className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              {t('about.cta')}
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
