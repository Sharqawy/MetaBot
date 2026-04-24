import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionHeader from '@/components/SectionHeader'
import { Compass, Factory, Brain } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const capabilitiesEn = [
  { icon: Compass, titleKey: 'cap.design.title', descKey: 'cap.design.desc' },
  { icon: Factory, titleKey: 'cap.manufacturing.title', descKey: 'cap.manufacturing.desc' },
  { icon: Brain, titleKey: 'cap.ai.title', descKey: 'cap.ai.desc' },
]

export default function Capabilities() {
  const { t } = useLanguage()
  const cardsRef = useScrollAnimation<HTMLDivElement>({
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
    stagger: 0.15,
    childrenSelector: '.capability-card',
  })

  return (
    <section className="section-padding-lg relative z-[1]">
      <div className="container-lg">
        <SectionHeader label={t('capabilities.label') as string} heading={t('capabilities.heading') as string} />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilitiesEn.map((cap) => (
            <div
              key={cap.titleKey}
              className="capability-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] p-8 group hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-[2px] bg-[#0eafff] mb-6" />
              <cap.icon size={32} className="text-[#0eafff] mb-6" strokeWidth={1.5} />
              <h5 className="text-xl max-md:text-lg font-semibold text-white mb-4 tracking-[0.01em]">
                {t(cap.titleKey)}
              </h5>
              <p className="text-sm text-[#b4bcd0] leading-relaxed">
                {t(cap.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
