import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, HeartPulse, Package, Plane, Hotel, Factory, GraduationCap } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const industriesEn = [
  { name: 'GOVERNMENT & SMART CITIES', desc: 'Transform public services with intelligent automation. From citizen service robots in government offices to smart city infrastructure management, our solutions help governments deliver efficient, modern services to their citizens.', icon: Building2, image: '/images/industry-government.jpg', applications: ['Citizen Service Centers', 'Smart City Infrastructure', 'Public Safety', 'Document Processing', 'Municipal Operations'] },
  { name: 'HEALTHCARE & HOSPITALS', desc: 'Improve patient outcomes and operational efficiency with medical assistant robots. Automate medication delivery, patient transport, and routine tasks so healthcare professionals can focus on what matters most — patient care.', icon: HeartPulse, image: '/images/industry-healthcare.jpg', applications: ['Medication Delivery', 'Patient Transport', 'Remote Consultation', 'Sanitization', 'Specimen Handling'] },
  { name: 'LOGISTICS & WAREHOUSING', desc: 'Revolutionize your supply chain with autonomous mobile robots. From inventory management to order fulfillment, our warehouse robots integrate seamlessly with your existing systems to maximize throughput and accuracy.', icon: Package, image: '/images/product-warehouse.jpg', applications: ['Inventory Management', 'Order Fulfillment', 'Goods-to-Person', 'Quality Inspection', 'Cross-docking'] },
  { name: 'AVIATION & AIRPORTS', desc: 'Enhance airport security and passenger experience with autonomous patrol and service robots. Our solutions provide 24/7 perimeter monitoring, passenger assistance, and operational support across airport facilities.', icon: Plane, image: '/images/case-airport.jpg', applications: ['Security Patrol', 'Passenger Assistance', 'Baggage Handling', 'Perimeter Monitoring', 'Terminal Operations'] },
  { name: 'HOSPITALITY & HOTELS', desc: 'Elevate guest experiences with intelligent service robots. From automated check-in to room service delivery, our hospitality robots create memorable stays while reducing operational costs.', icon: Hotel, image: '/images/product-reception.jpg', applications: ['Reception & Check-in', 'Room Service', 'Concierge', 'Housekeeping Support', 'Guest Engagement'] },
  { name: 'MANUFACTURING & INDUSTRY', desc: 'Transform production lines with industrial automation. Our robotic arms and autonomous systems handle assembly, welding, quality inspection, and material handling with precision and consistency.', icon: Factory, image: '/images/solution-industrial.jpg', applications: ['Assembly Lines', 'Quality Inspection', 'Material Handling', 'Welding & Fabrication', 'Packaging'] },
  { name: 'EDUCATION & RESEARCH', desc: 'Advance learning and discovery with educational robots. Our platforms support STEM education, research applications, and training programs across universities and research institutions.', icon: GraduationCap, image: '/images/about-robot.jpg', applications: ['STEM Education', 'Research Platforms', 'Lab Automation', 'Training Simulators', 'Competition Robotics'] },
]

const industriesAr = [
  { name: 'الحكومة والمدن الذكية', desc: 'حول الخدمات العامة بالأتمتة الذكية. من روبوتات خدمة المواطنين في المكاتب الحكومية إلى إدارة البنية التحتية للمدن الذكية، تساعد حلولنا الحكومات في تقديم خدمات فعالة وحديثة لمواطنيها.', icon: Building2, image: '/images/industry-government.jpg', applications: ['مراكز خدمة المواطنين', 'البنية التحتية للمدن الذكية', 'السلامة العامة', 'معالجة المستندات', 'عمليات البلدية'] },
  { name: 'الرعاية الصحية والمستشفيات', desc: 'حسّن نتائج المرضى وكفاءة العمليات مع روبوتات المساعدة الطبية. أتمتة توصيل الأدوية ونقل المرضى والمهام الروتينية حتى يتمكن المتخصصون في الرعاية الصحية من التركيز على ما يهم أكثر — رعاية المرضى.', icon: HeartPulse, image: '/images/industry-healthcare.jpg', applications: ['توصيل الأدوية', 'نقل المرضى', 'الاستشارة عن بُعد', 'التعقيم', 'معالجة العينات'] },
  { name: 'اللوجستيات والمستودعات', desc: 'ثورة في سلسلة التوريد الخاصة بك مع الروبوتات الجوالة المستقلة. من إدارة المخزون إلى إتمام الطلبات، تتكامل روبوتات مستودعاتنا بسلاسة مع أنظمتك الحالية لتعظيم الإنتاجية والدقة.', icon: Package, image: '/images/product-warehouse.jpg', applications: ['إدارة المخزون', 'إتمام الطلبات', 'البضائع للشخص', 'تفتيش الجودة', 'التوزيع المتقاطع'] },
  { name: 'الطيران والمطارات', desc: 'عزز أمن المطار وتجربة المسافرين مع روبوتات الدورية والخدمة المستقلة. توفر حلولنا مراقبة المحيط على مدار 24/7 ومساعدة المسافرين والدعم التشغيلي عبر مرافق المطار.', icon: Plane, image: '/images/case-airport.jpg', applications: ['دورية الأمن', 'مساعدة المسافرين', 'معالجة الأمتعة', 'مراقبة المحيط', 'عمليات الصالات'] },
  { name: 'الضيافة والفنادق', desc: 'ارتقِ بتجارب الضيوف مع روبوتات الخدمة الذكية. من تسجيل الوصول الآلي إلى توصيل خدمة الغرف، تخلق روبوتات الضيافة لدينا إقامات لا تُنسى مع تقليل التكاليف التشغيلية.', icon: Hotel, image: '/images/product-reception.jpg', applications: ['الاستقبال وتسجيل الوصول', 'خدمة الغرف', 'الكونسيرج', 'دعم التدبير المنزلي', 'إشراك الضيوف'] },
  { name: 'التصنيع والصناعة', desc: 'حول خطوط الإنتاج بالأتمتة الصناعية. تتعامل أذرعنا الروبوتية وأنظمتنا المستقلة مع التجميع واللحام وتفتيش الجودة ومعالجة المواد بدقة واتساق.', icon: Factory, image: '/images/solution-industrial.jpg', applications: ['خطوط التجميع', 'تفتيش الجودة', 'معالجة المواد', 'اللحام والتصنيع', 'التعبئة'] },
  { name: 'التعليم والبحث', desc: 'تقدم في التعلم والاكتشاف مع الروبوتات التعليمية. تدعم منصاتنا تعليم STEM وتطبيقات البحث وبرامج التدريب في الجامعات والمؤسسات البحثية.', icon: GraduationCap, image: '/images/about-robot.jpg', applications: ['تعليم STEM', 'منصات البحث', 'أتمتة المختبرات', 'محاكيات التدريب', 'روبوتات المنافسات'] },
]

export default function Industries() {
  const { lang, isRTL } = useLanguage()
  const gridRef = useRef<HTMLDivElement>(null)

  const industries = lang === 'en' ? industriesEn : industriesAr

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll('.industry-detail-card')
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
          <span className="text-caption text-[#0eafff] block mb-4">// {lang === 'en' ? 'INDUSTRIES' : 'القطاعات'}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {isRTL ? 'القطاعات\nالتي نخدمها' : 'INDUSTRIES WE\nSERVE'}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'من المدن الحكومية الذكية إلى الرعاية الصحية، واللوجستيات إلى الضيافة — اكتشف كيف تحول حلولنا الروبوتية العمليات في كل قطاع.'
              : 'From government smart cities to healthcare, logistics to hospitality — discover how our robotic solutions transform operations across every sector.'}
          </p>
        </div>
      </section>

      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="industry-detail-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] overflow-hidden group hover:border-[rgba(255,255,255,0.2)] transition-all duration-400"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={industry.image} alt={industry.name} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[rgba(23,23,23,0.3)] to-transparent" />
                  <div className={`absolute bottom-4 ${isRTL ? 'right-6' : 'left-6'} flex items-center gap-3`}>
                    <industry.icon size={28} className="text-[#0eafff]" strokeWidth={1.5} />
                    <h3 className="text-xl max-md:text-lg font-semibold text-white uppercase tracking-[0.02em]">
                      {industry.name}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className={`text-sm text-[#b4bcd0] leading-relaxed mb-4 ${isRTL ? 'leading-[1.8]' : ''}`}>
                    {industry.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {industry.applications.map((app) => (
                      <span key={app} className="px-3 py-1 text-xs uppercase tracking-wider border border-[rgba(255,255,255,0.15)] text-[#b4bcd0]">
                        {app}
                      </span>
                    ))}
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
