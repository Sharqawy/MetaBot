import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Calendar, Bot } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const projectsEn = [
  { client: 'KING KHALID INTERNATIONAL AIRPORT', title: 'Autonomous Security Patrol System', desc: 'Deployed a fleet of 12 security patrol robots across 450,000 sqm of airport facilities. The system provides 24/7 autonomous perimeter monitoring with zero blind spots, real-time threat detection, and integration with existing security infrastructure.', image: '/images/case-airport.jpg', location: 'Riyadh, Saudi Arabia', year: '2024', robots: '12 Units', results: ['40% faster security response', '24/7 autonomous coverage', 'Zero security incidents', '99.8% system uptime'] },
  { client: 'SAUDI GERMAN HOSPITAL', title: 'Medical Assistant Robot Fleet', desc: "Implemented 8 medical assistant robots across 6 hospital departments for patient transport, medication delivery, and remote consultation support. The fleet integrates with the hospital's HIS system for seamless workflow automation.", image: '/images/case-hospital.jpg', location: 'Jeddah, Saudi Arabia', year: '2024', robots: '8 Units', results: ['60% reduction in staff walking time', '99.97% medication accuracy', '2,400+ daily deliveries', '95% staff satisfaction'] },
  { client: 'ALMARAI CENTRAL WAREHOUSE', title: 'Automated Logistics Operation', desc: 'Deployed 25 autonomous mobile robots for goods-to-person order fulfillment across a 50,000 sqm distribution center. Full WMS integration enables real-time inventory tracking and dynamic route optimization.', image: '/images/product-warehouse.jpg', location: 'Riyadh, Saudi Arabia', year: '2023', robots: '25 Units', results: ['3x increase in pick rate', '99.99% order accuracy', '35% labor cost reduction', 'Zero workplace injuries'] },
  { client: 'RIYADH MUNICIPALITY', title: 'Smart City Service Robot Network', desc: 'Deployed a network of 20 government service robots across 5 municipal centers to assist citizens with document processing, appointment scheduling, and wayfinding. Full Arabic NLP support with integration to government digital services.', image: '/images/industry-government.jpg', location: 'Riyadh, Saudi Arabia', year: '2023', robots: '20 Units', results: ['50% reduction in wait times', '30% cost savings', '85% citizen satisfaction', '15,000+ daily interactions'] },
  { client: 'FOUR SEASONS HOTEL RIYADH', title: 'Hospitality Robot Concierge', desc: 'Implemented 4 reception and concierge robots to enhance guest experience with automated check-in, room service delivery, and multilingual concierge services. Seamless integration with hotel PMS and guest mobile app.', image: '/images/product-reception.jpg', location: 'Riyadh, Saudi Arabia', year: '2024', robots: '4 Units', results: ['4.8/5 guest rating', '45% faster check-in', 'Multilingual support (8 languages)', '24/7 concierge availability'] },
  { client: 'SABIC INDUSTRIAL COMPLEX', title: 'Factory Automation Overhaul', desc: 'Complete automation of 3 production lines with 18 robotic arms, automated quality inspection systems, and AI-powered process optimization. Reduced defect rates and increased throughput by 40%.', image: '/images/solution-industrial.jpg', location: 'Jubail, Saudi Arabia', year: '2023', robots: '18 Units', results: ['40% throughput increase', '99.5% quality compliance', '60% defect reduction', 'ROI achieved in 14 months'] },
]

const projectsAr = [
  { client: 'مطار الملك خالد الدولي', title: 'نظام الدورية الأمنية المستقل', desc: 'تم نشر أسطول من 12 روبوت دورية أمنية عبر 450,000 متر مربع من مرافق المطار. يوفر النظام مراقبة مستقلة للمحيط على مدار 24/7 بدون نقاط عمياء، وكشف التهديدات في الوقت الفعلي، والتكامل مع البنية التحتية الأمنية الحالية.', image: '/images/case-airport.jpg', location: 'الرياض، المملكة العربية السعودية', year: '2024', robots: '12 وحدة', results: ['أسرع استجابة أمنية بنسبة 40%', 'تغطية مستقلة 24/7', 'صفر حوادث أمنية', '99.8% وقت تشغيل النظام'] },
  { client: 'مستشفى السعودي الألماني', title: 'أسطول الروبوتات المساعدة الطبية', desc: 'تم تنفيذ 8 روبوتات مساعدة طبية عبر 6 أقسام في المستشفى لنقل المرضى وتوصيل الأدوية ودعم الاستشارة عن بُعد. يتكامل الأسطول مع نظام HIS في المستشفى لأتمتة سير العمل بسلاسة.', image: '/images/case-hospital.jpg', location: 'جدة، المملكة العربية السعودية', year: '2024', robots: '8 وحدات', results: ['تقليل وقت مشي الموظفين بنسبة 60%', '99.97% دقة الأدوية', 'أكثر من 2,400 توصيل يومي', '95% رضا الموظفين'] },
  { client: 'مستودع المركزي للمراعي', title: 'عملية لوجستية آلية', desc: 'تم نشر 25 روبوت جوّال مستقل لإتمام طلبات البضائع للشخص عبر مركز توزيع بمساحة 50,000 متر مربع. يتيح تكامل WMS الكامل تتبع المخزون في الوقت الفعلي وتحسين المسار الديناميكي.', image: '/images/product-warehouse.jpg', location: 'الرياض، المملكة العربية السعودية', year: '2023', robots: '25 وحدة', results: ['زيادة معدل الاختيار 3 أضعاف', '99.99% دقة الطلبات', 'تقليل تكاليف العمالة بنسبة 35%', 'صفر إصابات في مكان العمل'] },
  { client: 'بلدية الرياض', title: 'شبكة روبوتات خدمة المدينة الذكية', desc: 'تم نشر شبكة من 20 روبوت خدمة حكومية عبر 5 مراكز بلدية لمساعدة المواطنين في معالجة المستندات وجدولة المواعيد والإرشاد. دعم كامل للغة العربية NLP مع التكامل مع الخدمات الرقمية الحكومية.', image: '/images/industry-government.jpg', location: 'الرياض، المملكة العربية السعودية', year: '2023', robots: '20 وحدة', results: ['تقليل أوقات الانتظار بنسبة 50%', 'توفير 30% في التكاليف', '85% رضا المواطنين', 'أكثر من 15,000 تفاعل يومي'] },
  { client: 'فندق فور سيزونز الرياض', title: 'روبوت كونسيرج الضيافة', desc: 'تم تنفيذ 4 روبوتات استقبال وكونسيرج لتعزيز تجربة الضيوف مع تسجيل الوصول الآلي وتوصيل خدمة الغرف وخدمات الكونسيرج متعددة اللغات. تكامل سلس مع نظام PMS للفندق وتطبيق الضيف المحمول.', image: '/images/product-reception.jpg', location: 'الرياض، المملكة العربية السعودية', year: '2024', robots: '4 وحدات', results: ['تقييم ضيوف 4.8/5', 'تسجيل وصول أسرع بنسبة 45%', 'دعم متعدد اللغات (8 لغات)', 'توفر كونسيرج 24/7'] },
  { client: 'مجمع سابك الصناعي', title: 'تجديد أتمتة المصنع', desc: 'أتمتة كاملة لـ 3 خطوط إنتاج مع 18 ذراعاً روبوتية وأنظمة تفتيش جودة آلية وتحسين العمليات المدفوع بالذكاء الاصطناعي. تم تقليل معدلات العيوب وزيادة الإنتاجية بنسبة 40%.', image: '/images/solution-industrial.jpg', location: 'الجبيل، المملكة العربية السعودية', year: '2023', robots: '18 وحدة', results: ['زيادة الإنتاجية بنسبة 40%', '99.5% امتثال الجودة', 'تقليل العيوب بنسبة 60%', 'تحقيق العائد على الاستثمار في 14 شهراً'] },
]

export default function Projects() {
  const { lang, isRTL } = useLanguage()
  const gridRef = useRef<HTMLDivElement>(null)

  const projects = lang === 'en' ? projectsEn : projectsAr

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll('.project-card')
    gsap.fromTo(cards, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%', toggleActions: 'play none none none' },
    })
  }, [])

  return (
    <div className="pt-[72px] max-md:pt-16">
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {lang === 'en' ? 'PROJECTS' : 'المشاريع'}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {isRTL ? 'دراسات الحالة\nوالمشاريع' : 'CASE STUDIES &\nPROJECTS'}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'نشرات في العالم الحقيقي تقدم نتائج قابلة للقياس للمؤسسات والحكومات في جميع أنحاء الشرق الأوسط.'
              : 'Real-world deployments delivering measurable results for enterprises and governments across the Middle East.'}
          </p>
        </div>
      </section>

      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div ref={gridRef} className="space-y-16 max-md:space-y-12">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="project-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] overflow-hidden group hover:border-[rgba(255,255,255,0.2)] transition-all duration-400"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`relative aspect-[16/10] max-lg:aspect-[16/9] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105" />
                  </div>
                  <div className={`p-8 md:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''} ${isRTL ? 'text-right' : ''}`}>
                    <div className={`flex flex-wrap items-center gap-4 mb-4 text-xs uppercase tracking-wider text-[#b4bcd0] ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="flex items-center gap-1"><MapPin size={12} />{project.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} />{project.year}</span>
                      <span className="flex items-center gap-1"><Bot size={12} />{project.robots}</span>
                    </div>
                    <span className="text-caption text-[#0eafff] block mb-2">{project.client}</span>
                    <h3 className="text-2xl max-md:text-xl font-semibold text-white mb-4">{project.title}</h3>
                    <p className={`text-sm text-[#b4bcd0] leading-relaxed mb-6 ${isRTL ? 'leading-[1.8]' : ''}`}>{project.desc}</p>
                    <div className="space-y-2 mb-6">
                      {project.results.map((r) => (
                        <div key={r} className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className="w-1.5 h-1.5 bg-[#0eafff] rounded-full" />
                          <span className="text-sm text-white">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
