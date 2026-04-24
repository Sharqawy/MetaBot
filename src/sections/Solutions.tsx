import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Bot, SlidersHorizontal, Wrench } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const solutionsData = [
  { icon: SlidersHorizontal, titleKey: 'solution.custom.title', descKey: 'solution.custom.desc' },
  { icon: Wrench, titleKey: 'solution.maintenance.title', descKey: 'solution.maintenance.desc' },
]

export default function Solutions() {
  const { t, isRTL } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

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

    if (featuredRef.current) {
      tl.fromTo(featuredRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' })
    }
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.solution-card')
      tl.fromTo(cards, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out' }, '-=0.6')
    }

    return () => { tl.kill() }
  }, [])

  return (
    <section ref={sectionRef} className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <SectionHeader label={t('solutions.label') as string} heading={t('solutions.heading') as string} />

        {/* Featured Solution */}
        <div
          ref={featuredRef}
          className="relative aspect-[21/9] max-md:aspect-[16/9] overflow-hidden border border-[rgba(255,255,255,0.1)] mb-6 group"
        >
          <img
            src="/images/solution-industrial.jpg"
            alt={t('solution.industrial.title') as string}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[rgba(23,23,23,0.75)] group-hover:bg-[rgba(23,23,23,0.65)] transition-all duration-400" />
          <div className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} p-8 md:p-12 max-w-[700px] group-hover:-translate-y-2 transition-transform duration-400 ${isRTL ? 'text-right' : ''}`}>
            <Bot size={40} className="text-[#0eafff] mb-4" strokeWidth={1.5} />
            <h3 className={`text-[40px] max-lg:text-[32px] max-md:text-[24px] font-semibold uppercase tracking-[0.02em] leading-[1.1] text-white mb-4 ${isRTL ? 'leading-[1.2]' : ''}`}>
              {t('solution.industrial.title')}
            </h3>
            <p className="text-base text-[#b4bcd0] leading-relaxed mb-6">
              {t('solution.industrial.desc')}
            </p>
            <Link
              to="/solutions"
              className={`inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group/link ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              {t('solution.industrial.cta')}
              <ArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1 rtl:rotate-180 rtl:group-hover/link:-translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Bottom Two Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutionsData.map((sol) => (
            <div
              key={sol.titleKey}
              className="solution-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] p-8 group hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-[2px] bg-[#0eafff] mb-6" />
              <sol.icon size={32} className="text-[#0eafff] mb-6" strokeWidth={1.5} />
              <h5 className="text-xl max-md:text-lg font-semibold text-white mb-4 tracking-[0.01em]">
                {t(sol.titleKey)}
              </h5>
              <p className="text-sm text-[#b4bcd0] leading-relaxed">
                {t(sol.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
