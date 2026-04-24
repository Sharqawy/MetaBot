import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Bot, SlidersHorizontal, Wrench, Cpu, ClipboardCheck, Headphones } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const solutionsEn = [
  { icon: Bot, title: 'INDUSTRIAL AUTOMATION SYSTEMS', desc: 'Complete factory automation solutions integrating robotic arms, conveyor systems, quality inspection, and AI-powered process optimization. Transform your production line into a fully autonomous, data-driven operation.', features: ['Turnkey Integration', 'Process Optimization', 'Real-time Analytics', 'Predictive Maintenance', 'Safety Compliance', 'Scalable Architecture'] },
  { icon: SlidersHorizontal, title: 'CUSTOM ROBOTICS DEVELOPMENT', desc: 'Bespoke robotic solutions engineered from the ground up. Whether you need a specialized surgical assistant, a hazardous environment explorer, or a unique manufacturing tool — our team designs and builds robots for your exact mission.', features: ['Concept to Production', 'Rapid Prototyping', 'Bespoke End-Effectors', 'Custom Software', 'IP Ownership', 'Full Documentation'] },
  { icon: Wrench, title: 'MAINTENANCE & SUPPORT', desc: 'Comprehensive lifecycle support including preventive maintenance, software updates, remote diagnostics, and 24/7 technical assistance. Our global service network ensures your robots operate at peak performance around the clock.', features: ['24/7 Technical Support', 'Preventive Maintenance', 'Remote Diagnostics', 'Software Updates', 'Spare Parts', 'Field Service'] },
  { icon: Cpu, title: 'AI INTEGRATION & SOFTWARE', desc: "Embed intelligence into your existing systems with our AI integration services. From computer vision and NLP to predictive analytics and autonomous decision-making — we make your operations smarter.", features: ['Computer Vision', 'Natural Language Processing', 'Predictive Analytics', 'Machine Learning', 'API Integration', 'Cloud Platform'] },
  { icon: ClipboardCheck, title: 'CONSULTING & ASSESSMENT', desc: 'Strategic robotics consulting to identify automation opportunities, assess ROI, and develop implementation roadmaps. Our experts help you make informed decisions about where and how to deploy robotics for maximum impact.', features: ['ROI Analysis', 'Feasibility Studies', 'Implementation Roadmaps', 'Vendor Selection', 'Risk Assessment', 'Change Management'] },
  { icon: Headphones, title: 'TRAINING & CERTIFICATION', desc: 'Comprehensive training programs for your team to operate, maintain, and optimize robotic systems. From operator certification to advanced troubleshooting — we ensure your team is fully equipped.', features: ['Operator Training', 'Maintenance Certification', 'Programming Courses', 'Safety Protocols', 'Online Learning', 'On-site Workshops'] },
]

const solutionsAr = [
  { icon: Bot, title: 'أنظمة الأتمتة الصناعية', desc: 'حلول أتمتة المصانع الكاملة تجمع بين الأذرع الروبوتية وأنظمة النقل وتفتيش الجودة والتحسين المدفوع بالذكاء الاصطناعي. حوّل خط الإنتاج الخاص بك إلى عملية مستقلة ومدفوعة بالبيانات بالكامل.', features: ['تكامل جاهز', 'تحسين العمليات', 'التحليلات في الوقت الفعلي', 'الصيانة التنبؤية', 'الامتثال للسلامة', 'البنية القابلة للتوسع'] },
  { icon: SlidersHorizontal, title: 'تطوير الروبوتات المخصصة', desc: 'حلول روبوتية مخصصة مصممة من الألف إلى الياء. سواء كنت تحتاج إلى مساعد جراحي متخصص، أو مستكشف بيئات خطرة، أو أداة تصنيع فريدة — يقوم فريقنا بتصميم وبناء الروبوتات لمهمتك الدقيقة.', features: ['من الفكرة إلى الإنتاج', 'النماذج الأولية السريعة', 'أطراف نهائية مخصصة', 'برمجيات مخصصة', 'ملكية IP', 'توثيق كامل'] },
  { icon: Wrench, title: 'الصيانة والدعم', desc: 'دعم شامل لدورة الحياة يشمل الصيانة الوقائية وتحديثات البرمجيات والتشخيص عن بُعد والمساعدة الفنية على مدار 24/7. تضمن شبكة خدماتنا العالمية أن روبوتاتك تعمل بأقصى أداء على مدار الساعة.', features: ['دعم فني 24/7', 'الصيانة الوقائية', 'التشخيص عن بُعد', 'تحديثات البرمجيات', 'قطع الغيار', 'خدمة الميدان'] },
  { icon: Cpu, title: 'تكامل الذكاء الاصطناعي والبرمجيات', desc: 'أدمج الذكاء في أنظمتك الحالية مع خدمات تكامل الذكاء الاصطناعي. من رؤية الكمبيوتر ومعالجة اللغة الطبيعية إلى التحليلات التنبؤية واتخاذ القرار المستقل — نجعل عملياتك أكثر ذكاءً.', features: ['رؤية الكمبيوتر', 'معالجة اللغة الطبيعية', 'التحليلات التنبؤية', 'التعلم الآلي', 'تكامل API', 'المنصة السحابية'] },
  { icon: ClipboardCheck, title: 'الاستشارات والتقييم', desc: 'استشارات استراتيجية في الروبوتات لتحديد فرص الأتمتة وتقييم العائد على الاستثمار وتطوير خرائط طريق التنفيذ. يساعدك خبراؤنا في اتخاذ قرارات مستنيرة حول مكان وكيفية نشر الروبوتات للتأثير الأقصى.', features: ['تحليل العائد على الاستثمار', 'دراسات الجدوى', 'خرائط طريق التنفيذ', 'اختيار الموردين', 'تقييم المخاطر', 'إدارة التغيير'] },
  { icon: Headphones, title: 'التدريب والشهادات', desc: 'برامج تدريب شاملة لفريقك لتشغيل وصيانة وتحسين الأنظمة الروبوتية. من شهادة المشغل إلى استكشاف الأخطاء المتقدم — نضمن أن فريقك مجهز بالكامل.', features: ['تدريب المشغلين', 'شهادة الصيانة', 'دورات البرمجة', 'بروتوكولات السلامة', 'التعلم عبر الإنترنت', 'ورش عمل في الموقع'] },
]

export default function Solutions() {
  const { lang, isRTL } = useLanguage()
  const gridRef = useRef<HTMLDivElement>(null)

  const solutions = lang === 'en' ? solutionsEn : solutionsAr

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll('.solution-detail-card')
    gsap.fromTo(cards, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%', toggleActions: 'play none none none' },
    })
  }, [])

  return (
    <div className="pt-[72px] max-md:pt-16">
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {lang === 'en' ? 'SOLUTIONS' : 'الحلول'}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {isRTL ? (
              <>أتمتة<br />شاملة</>
            ) : (
              <>END-TO-END<br />AUTOMATION</>
            )}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'من الفكرة إلى النشر وما بعده — حلول وخدمات روبوتية شاملة تحول عملياتك.'
              : 'From concept to deployment and beyond — comprehensive robotic solutions and services that transform your operations.'}
          </p>
        </div>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.1)]">
        <div className="relative aspect-[21/9] max-md:aspect-[16/9] overflow-hidden">
          <img src="/images/solution-industrial.jpg" alt="Industrial Automation" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[rgba(23,23,23,0.75)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <Bot size={48} className="text-[#0eafff] mb-4" strokeWidth={1.5} />
            <h2 className={`text-[40px] max-md:text-[28px] font-semibold uppercase tracking-[0.02em] text-white mb-4 ${isRTL ? 'leading-[1.2]' : ''}`}>
              {isRTL ? 'الأتمتة الصناعية' : 'INDUSTRIAL AUTOMATION'}
            </h2>
            <p className="text-[#b4bcd0] max-w-[600px] mb-6">
              {isRTL
                ? 'حلول جاهزة بالكامل لأتمتة المصانع، من الأذرع الروبوتية إلى أنظمة مراقبة الجودة المدفوعة بالذكاء الاصطناعي.'
                : 'Complete turnkey solutions for factory automation, from robotic arms to AI-powered quality control systems.'}
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]">
              {isRTL ? 'احصل على استشارة' : 'GET A CONSULTATION'}
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => (
              <div
                key={sol.title}
                className="solution-detail-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] p-8 group hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-[2px] bg-[#0eafff] mb-6" />
                <sol.icon size={32} className="text-[#0eafff] mb-6" strokeWidth={1.5} />
                <h4 className="text-xl font-semibold text-white mb-4">{sol.title}</h4>
                <p className={`text-sm text-[#b4bcd0] leading-relaxed mb-6 ${isRTL ? 'leading-[1.8]' : ''}`}>{sol.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {sol.features.map((f) => (
                    <span key={f} className="px-3 py-1 text-xs uppercase tracking-wider border border-[rgba(255,255,255,0.15)] text-[#b4bcd0]">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
