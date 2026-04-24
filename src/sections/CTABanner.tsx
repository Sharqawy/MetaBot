import { Link } from 'react-router-dom'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/contexts/LanguageContext'

export default function CTABanner() {
  const { t, isRTL } = useLanguage()
  const ref = useScrollAnimation<HTMLDivElement>({
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
  })

  return (
    <section className="relative z-[1] border-t border-[rgba(255,255,255,0.1)] section-padding-lg overflow-hidden">
      {/* Blue glow background */}
      <div
        className="absolute inset-0 pointer-events-none animate-glow-pulse"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(14, 175, 255, 0.06) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className={`container-md text-center relative ${isRTL ? 'rtl-content' : ''}`}>
        <h2 className={`text-[56px] max-lg:text-[44px] max-md:text-[34px] font-bold uppercase tracking-[0.03em] leading-[1.05] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
          {t('cta.heading')}
        </h2>
        <p className={`text-lg md:text-xl text-[#b4bcd0] leading-relaxed max-w-[640px] mx-auto mb-10 ${isRTL ? 'leading-[1.8]' : ''}`}>
          {t('cta.subtitle')}
        </p>
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          <Link
            to="/contact"
            className="px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff] w-full sm:w-auto text-center"
          >
            {t('cta.btn1')}
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border border-[#0eafff] text-[#0eafff] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-[#0eafff] hover:text-[#171717] w-full sm:w-auto text-center"
          >
            {t('cta.btn2')}
          </Link>
        </div>
      </div>
    </section>
  )
}
