import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useLanguage } from '@/contexts/LanguageContext'

interface SectionHeaderProps {
  label: string
  heading: string
  centered?: boolean
  className?: string
}

export default function SectionHeader({ label, heading, centered = true, className = '' }: SectionHeaderProps) {
  const { isRTL } = useLanguage()
  const ref = useScrollAnimation<HTMLDivElement>({
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
  })

  return (
    <div
      ref={ref}
      className={`mb-16 max-md:mb-12 ${centered ? 'text-center' : ''} ${isRTL ? 'rtl-content' : ''} ${className}`}
    >
      <span className="text-caption text-[#0eafff] block mb-4">{label}</span>
      <h2 className={`text-[56px] max-lg:text-[44px] max-md:text-[34px] font-bold uppercase tracking-[0.03em] leading-[1.05] text-white ${isRTL ? 'leading-[1.15]' : ''}`}>
        {heading}
      </h2>
    </div>
  )
}
