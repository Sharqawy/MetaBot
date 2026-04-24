import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const productsData = [
  {
    nameKey: 'product.reception.name',
    descKey: 'product.reception.desc',
    image: '/images/product-reception.jpg',
  },
  {
    nameKey: 'product.security.name',
    descKey: 'product.security.desc',
    image: '/images/product-security.jpg',
  },
  {
    nameKey: 'product.warehouse.name',
    descKey: 'product.warehouse.desc',
    image: '/images/product-warehouse.jpg',
  },
]

export default function Products() {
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

    const cardElements = cards.querySelectorAll('.product-card')
    tl.fromTo(cardElements, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, ease: 'power2.out' })

    return () => { tl.kill() }
  }, [])

  return (
    <section ref={sectionRef} className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <SectionHeader label={t('products.label') as string} heading={t('products.heading') as string} />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productsData.map((product) => (
            <div
              key={product.nameKey}
              className="product-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] group hover:border-[rgba(255,255,255,0.2)] transition-all duration-400 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={t(product.nameKey) as string}
                  className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h5 className="text-lg font-semibold text-white mb-2 tracking-[0.01em]">
                  {t(product.nameKey)}
                </h5>
                <p className="text-sm text-[#b4bcd0] leading-relaxed mb-4">
                  {t(product.descKey)}
                </p>
                <Link
                  to="/products"
                  className={`inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group/link ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {t('view_details')}
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1 rtl:rotate-180 rtl:group-hover/link:-translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {t('products.view_all')}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
