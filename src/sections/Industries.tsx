import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Building2, HeartPulse, Package } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const industriesData = [
  { nameKey: 'industry.government', image: '/images/industry-government.jpg', icon: Building2 },
  { nameKey: 'industry.healthcare', image: '/images/industry-healthcare.jpg', icon: HeartPulse },
  { nameKey: 'industry.logistics', image: '/images/industry-logistics.jpg', icon: Package },
]

export default function Industries() {
  const { t, isRTL } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const section = sectionRef.current
    const cards = cardsRef.current
    if (!section || !cards) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    const cardElements = cards.querySelectorAll('.industry-card')
    tl.fromTo(cardElements, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' })

    return () => { tl.kill() }
  }, [])

  return (
    <section ref={sectionRef} className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <SectionHeader label={t('industries.label') as string} heading={t('industries.heading') as string} />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industriesData.map((industry) => (
            <Link
              to="/industries"
              key={industry.nameKey}
              className="industry-card relative aspect-[4/3] max-md:aspect-[16/9] overflow-hidden border border-[rgba(255,255,255,0.1)] group"
            >
              <img
                src={industry.image}
                alt={t(industry.nameKey) as string}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[rgba(23,23,23,0.65)] group-hover:bg-[rgba(23,23,23,0.5)] transition-all duration-400" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 group-hover:-translate-y-2 transition-transform duration-400">
                <industry.icon size={40} className="text-white mb-4" strokeWidth={1.5} />
                <h4 className="text-2xl max-md:text-xl font-semibold text-white mb-3">
                  {t(industry.nameKey)}
                </h4>
                <span className={`inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t('explore')}
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/industries"
            className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {t('industries.explore')}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
