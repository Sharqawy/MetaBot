import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const casesData = [
  {
    clientKey: 'case.airport.client',
    titleKey: 'case.airport.title',
    descKey: 'case.airport.desc',
    image: '/images/case-airport.jpg',
    metrics: ['12 ROBOTS', '40% FASTER RESPONSE', '24/7 COVERAGE'],
  },
  {
    clientKey: 'case.hospital.client',
    titleKey: 'case.hospital.title',
    descKey: 'case.hospital.desc',
    image: '/images/case-hospital.jpg',
    metrics: ['8 ROBOTS', '60% TIME SAVED', '99.97% ACCURACY'],
  },
]

export default function CaseStudies() {
  const { t, isRTL } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const section = sectionRef.current
    const cards = cardsRef.current
    if (!section || !cards) return

    const cardElements = cards.querySelectorAll('.case-card')
    const fromX1 = isRTL ? 60 : -60
    const fromX2 = isRTL ? -60 : 60
    gsap.fromTo(cardElements[0], { opacity: 0, x: fromX1 }, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
    })
    gsap.fromTo(cardElements[1], { opacity: 0, x: fromX2 }, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
    })
  }, [isRTL])

  return (
    <section ref={sectionRef} className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <SectionHeader label={t('cases.label') as string} heading={t('cases.heading') as string} />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {casesData.map((c) => (
            <div
              key={c.titleKey}
              className="case-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] group hover:border-[rgba(255,255,255,0.2)] transition-all duration-400"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={c.image}
                  alt={t(c.titleKey) as string}
                  className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                />
              </div>
              <div className="p-8 max-md:p-6">
                <span className="text-caption text-[#0eafff] block mb-3">{t(c.clientKey)}</span>
                <h4 className="text-2xl max-md:text-xl font-semibold text-white mb-4 leading-[1.2]">
                  {t(c.titleKey)}
                </h4>
                <p className={`text-sm text-[#b4bcd0] leading-relaxed mb-6 ${isRTL ? 'leading-[1.8]' : ''}`}>
                  {t(c.descKey)}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  {c.metrics.map((m) => (
                    <span key={m} className="text-caption text-[#b4bcd0]">
                      {m}
                    </span>
                  ))}
                </div>
                <Link
                  to="/projects"
                  className={`inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group/link ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {t('read_case')}
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1 rtl:rotate-180 rtl:group-hover/link:-translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/projects"
            className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {t('cases.view_all')}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
