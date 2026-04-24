import { useCountUp } from '@/hooks/useCountUp'
import { useLanguage } from '@/contexts/LanguageContext'

function StatItem({ end, suffix, labelKey, decimals = 0 }: { end: number; suffix: string; labelKey: string; decimals?: number }) {
  const { ref, display } = useCountUp({ end, duration: 2, suffix, decimals })

  return (
    <div ref={ref} className="text-center px-4 py-6 relative">
      <div className="text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold text-[#0eafff] leading-none mb-3">
        {display}
      </div>
      <div className="text-caption text-white tracking-[0.08em]">{labelKey}</div>
    </div>
  )
}

export default function Stats() {
  const { t } = useLanguage()

  const stats = [
    { end: 50000, suffix: '+', labelKey: t('stat.robots') as string },
    { end: 500, suffix: '+', labelKey: t('stat.clients') as string },
    { end: 25, suffix: '+', labelKey: t('stat.countries') as string },
    { end: 99.9, suffix: '%', labelKey: t('stat.uptime') as string, decimals: 1 },
  ]

  return (
    <section className="relative z-[1] border-t border-b border-[rgba(255,255,255,0.1)] py-20 max-md:py-12">
      <div className="container-lg">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x-0 lg:divide-x divide-[rgba(255,255,255,0.15)]">
          {stats.map((stat, index) => (
            <div key={stat.labelKey} className="relative">
              <StatItem end={stat.end} suffix={stat.suffix} labelKey={stat.labelKey} decimals={stat.decimals} />
              {index < stats.length - 1 && (
                <div className="lg:hidden absolute bottom-0 left-[10%] right-[10%] h-px bg-[rgba(255,255,255,0.15)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
