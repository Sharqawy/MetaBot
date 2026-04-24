import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ChevronDown } from 'lucide-react'
import DiagonalAccent from '@/components/DiagonalAccent'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Hero() {
  const { t, isRTL } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const heading1Ref = useRef<HTMLDivElement>(null)
  const heading2Ref = useRef<HTMLDivElement>(null)
  const heading3Ref = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const tl = gsap.timeline()

    tl.fromTo(labelRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.8 })
      .fromTo(heading1Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .fromTo(heading2Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.65')
      .fromTo(heading3Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.65')
      .fromTo(subRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .fromTo(ctaRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.3')
      .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 0.5, duration: 0.6, ease: 'power2.out' }, '-=0.2')

    return () => { tl.kill() }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const opacity = window.scrollY > 100 ? 0 : 0.5
        scrollRef.current.style.opacity = String(opacity)
        scrollRef.current.style.transition = 'opacity 0.3s ease'
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="/images/hero-bg.jpg"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[rgba(23,23,23,0.7)] z-[1]" />

      {/* Diagonal Accent */}
      <DiagonalAccent position={isRTL ? 'top-left' : 'top-right'} size={400} className="z-[3]" />

      {/* Content */}
      <div className={`relative z-[4] text-center px-6 max-w-[800px] mx-auto ${isRTL ? 'rtl-content' : ''}`}>
        <span ref={labelRef} className="text-caption text-[#0eafff] block mb-6 opacity-0">
          {t('hero.label')}
        </span>

        <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-8 ${isRTL ? 'leading-[1.1]' : ''}`}>
          <div ref={heading1Ref} className="opacity-0">{t('hero.line1')}</div>
          <div ref={heading2Ref} className="opacity-0">{t('hero.line2')}</div>
          <div ref={heading3Ref} className="opacity-0">{t('hero.line3')}</div>
        </h1>

        <p
          ref={subRef}
          className={`text-lg md:text-xl text-[#b4bcd0] leading-relaxed max-w-[560px] mx-auto mb-10 opacity-0 ${isRTL ? 'leading-[1.8]' : ''}`}
        >
          {t('hero.subtitle')}
        </p>

        <div ref={ctaRef} className={`flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          <Link
            to="/solutions"
            className="px-8 py-4 border border-[#0eafff] text-[#0eafff] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-[#0eafff] hover:text-[#171717]"
          >
            {t('hero.cta1')}
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]"
          >
            {t('hero.cta2')}
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[4] opacity-0 hidden md:block"
      >
        <ChevronDown size={24} className="text-white animate-bounce-slow" />
      </div>
    </section>
  )
}
