import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles, ShieldCheck, Truck, Stethoscope, Building2, Settings } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const productsEn = [
  { name: 'RECEPTION ROBOT', tagline: 'The Face of Modern Hospitality', desc: 'AI-powered humanoid receptionist with natural language processing, facial recognition, and multi-language support. Creates memorable first impressions while handling visitor management, wayfinding, and FAQ responses autonomously.', features: ['Multi-language NLP', 'Facial Recognition', 'Visitor Management', 'Wayfinding', 'Emotion Detection', '24/7 Operation'], image: '/images/product-reception.jpg', icon: Sparkles, industries: ['Hotels', 'Government Offices', 'Corporate HQ', 'Hospitals'] },
  { name: 'SECURITY PATROL ROBOT', tagline: 'Autonomous Protection, Day and Night', desc: 'Autonomous 24/7 security patrol with real-time threat detection, thermal imaging, and instant alert systems. Equipped with advanced sensors and AI-driven anomaly detection for comprehensive perimeter security.', features: ['Thermal Imaging', 'License Plate Recognition', 'Anomaly Detection', 'Real-time Alerts', 'Autonomous Navigation', 'Night Vision'], image: '/images/product-security.jpg', icon: ShieldCheck, industries: ['Airports', 'Industrial Facilities', 'Critical Infrastructure', 'Smart Cities'] },
  { name: 'WAREHOUSE ROBOT', tagline: 'Logistics Intelligence in Motion', desc: 'Autonomous mobile robot for inventory management, order fulfillment, and logistics optimization. Integrates seamlessly with existing WMS and ERP systems to transform warehouse operations.', features: ['WMS Integration', 'Pick & Place', 'Inventory Tracking', 'Dynamic Routing', 'Collision Avoidance', 'Fleet Coordination'], image: '/images/product-warehouse.jpg', icon: Truck, industries: ['E-commerce', 'Distribution Centers', 'Manufacturing', 'Retail'] },
  { name: 'MEDICAL ASSISTANT ROBOT', tagline: 'Precision Care, Automated Delivery', desc: 'Specialized healthcare robot for patient transport, medication delivery, specimen handling, and remote consultation support. Designed to meet strict medical hygiene standards.', features: ['Medication Delivery', 'Patient Transport', 'Specimen Handling', 'UV Sanitization', 'HIPAA Compliant', 'Emergency Response'], image: '/images/case-hospital.jpg', icon: Stethoscope, industries: ['Hospitals', 'Clinics', 'Pharmaceuticals', 'Elderly Care'] },
  { name: 'GOVERNMENT SERVICE ROBOT', tagline: 'Smart Public Service, Redefined', desc: 'Purpose-built for government offices and public service centers. Handles citizen inquiries, document processing, appointment scheduling, and service navigation with full Arabic and English support.', features: ['Document Processing', 'Queue Management', 'Arabic/English NLP', 'Form Assistance', 'ID Verification', 'Report Generation'], image: '/images/industry-government.jpg', icon: Building2, industries: ['Government Offices', 'Municipalities', 'Courts', 'Passport Centers'] },
  { name: 'CUSTOM INDUSTRIAL ROBOT', tagline: 'Engineered for Your Exact Mission', desc: 'Fully customized robotic solutions designed and built to your exact specifications. From hazardous environment exploration to precision manufacturing tasks — if you can imagine it, we can build it.', features: ['Custom Design', 'Bespoke End-Effectors', 'Specialized Sensors', 'API Integration', 'Full Documentation', 'Lifetime Support'], image: '/images/solution-industrial.jpg', icon: Settings, industries: ['Manufacturing', 'Oil & Gas', 'Mining', 'Research Labs'] },
]

const productsAr = [
  { name: 'روبوت الاستقبال', tagline: 'وجه الضيافة العصرية', desc: 'روبوت استقبال بشري مدعوم بالذكاء الاصطناعي مع معالجة اللغة الطبيعية والتعرف على الوجوه ودعم متعدد اللغات. يخلق انطباعات أولى لا تُنسى مع التعامل مع إدارة الزوار والإرشاد والرد على الأسئلة بشكل مستقل.', features: ['معالجة اللغة الطبيعية متعددة اللغات', 'التعرف على الوجوه', 'إدارة الزوار', 'الإرشاد', 'كشف العواطف', 'التشغيل 24/7'], image: '/images/product-reception.jpg', icon: Sparkles, industries: ['الفنادق', 'المكاتب الحكومية', 'المقرات الرئيسية', 'المستشفيات'] },
  { name: 'روبوت الدورية الأمنية', tagline: 'حماية مستقلة ليلاً ونهاراً', desc: 'دورية أمنية مستقلة على مدار 24/7 مع كشف التهديدات في الوقت الفعلي والتصوير الحراري وأنظمة الإنذار الفورية. مجهز بأجهزة استشعار متقدمة وكشف الشذوذ المدفوع بالذكاء الاصطناعي لأمن المحيط الشامل.', features: ['التصوير الحراري', 'التعرف على لوحات المركبات', 'كشف الشذوذ', 'التنبيهات الفورية', 'الملاحة المستقلة', 'الرؤية الليلية'], image: '/images/product-security.jpg', icon: ShieldCheck, industries: ['المطارات', 'المنشآت الصناعية', 'البنية التحتية الحيوية', 'المدن الذكية'] },
  { name: 'روبوت المستودع', tagline: 'ذكاء لوجستي في حركة', desc: 'روبوت جوّال مستقل لإدارة المخزون وإتمام الطلبات وتحسين اللوجستيات. يتكامل بسلاسة مع أنظمة WMS وERP الموجودة لتحويل عمليات المستودعات.', features: ['تكامل WMS', 'الاختيار والوضع', 'تتبع المخزون', 'التوجيه الديناميكي', 'تجنب الاصطدام', 'تنسيق الأسطول'], image: '/images/product-warehouse.jpg', icon: Truck, industries: ['التجارة الإلكترونية', 'مراكز التوزيع', 'التصنيع', 'التجزئة'] },
  { name: 'روبوت المساعد الطبي', tagline: 'رعاية دقيقة، توصيل آلي', desc: 'روبوت صحي متخصص لنقل المرضى وتوصيل الأدوية ومعالجة العينات ودعم الاستشارة عن بُعد. مصمم ليتوافق مع معايير النظافة الطبية الصارمة.', features: ['توصيل الأدوية', 'نقل المرضى', 'معالجة العينات', 'التعقيم بالأشعة فوق البنفسجية', 'متوافق مع HIPAA', 'الاستجابة للطوارئ'], image: '/images/case-hospital.jpg', icon: Stethoscope, industries: ['المستشفيات', 'العيادات', 'الأدوية', 'رعاية المسنين'] },
  { name: 'روبوت خدمة الحكومة', tagline: 'خدمة عامة ذكية، إعادة تعريف', desc: 'مصمم خصيصاً للمكاتب الحكومية ومراكز الخدمة العامة. يتعامل مع استفسارات المواطنين ومعالجة المستندات وجدولة المواعيد والتنقل في الخدمة بدعم كامل للعربية والإنجليزية.', features: ['معالجة المستندات', 'إدارة الطابور', 'معالجة اللغة العربية/الإنجليزية', 'مساعدة النماذج', 'التحقق من الهوية', 'توليد التقارير'], image: '/images/industry-government.jpg', icon: Building2, industries: ['المكاتب الحكومية', 'البلديات', 'المحاكم', 'مراكز الجوازات'] },
  { name: 'روبوت صناعي مخصص', tagline: 'مهندس لمهمتك الدقيقة', desc: 'حلول روبوتية مخصصة بالكامل مصممة ومبنية حسب مواصفاتك الدقيقة. من استكشاف البيئات الخطرة إلى مهام التصنيع الدقيقة — إذا استطعت تخيلها، يمكننا بناؤها.', features: ['تصميم مخصص', 'أطراف نهائية مخصصة', 'أجهزة استشعار متخصصة', 'تكامل API', 'توثيق كامل', 'دعم مدى الحياة'], image: '/images/solution-industrial.jpg', icon: Settings, industries: ['التصنيع', 'النفط والغاز', 'التعدين', 'معامل البحث'] },
]

export default function Products() {
  const { lang, isRTL } = useLanguage()
  const gridRef = useRef<HTMLDivElement>(null)

  const products = lang === 'en' ? productsEn : productsAr

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll('.product-detail-card')
    gsap.fromTo(cards, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%', toggleActions: 'play none none none' },
    })
  }, [])

  return (
    <div className="pt-[72px] max-md:pt-16">
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {lang === 'en' ? 'PRODUCTS' : 'المنتجات'}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {isRTL ? 'مجموعة\nمنتجاتنا' : 'OUR PRODUCT\nLINEUP'}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'من الاستقبال إلى الأمن، من المستودعات إلى الرعاية الصحية — اكتشف الحلول الروبوتية التي تحول الصناعات في جميع أنحاء الشرق الأوسط.'
              : 'From reception to security, warehousing to healthcare — discover the robotic solutions transforming industries across the Middle East.'}
          </p>
        </div>
      </section>

      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div ref={gridRef} className="space-y-20 max-md:space-y-12">
            {products.map((product, index) => (
              <div
                key={product.name}
                className={`product-detail-card grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={`relative aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.1)] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} ${isRTL ? 'text-right' : ''}`}>
                  <product.icon size={40} className="text-[#0eafff] mb-6" strokeWidth={1.5} />
                  <h3 className={`text-[40px] max-md:text-[28px] font-semibold uppercase tracking-[0.02em] leading-[1.1] text-white mb-2 ${isRTL ? 'leading-[1.2]' : ''}`}>
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#0eafff] uppercase tracking-wider mb-6">{product.tagline}</p>
                  <p className={`text-base text-[#b4bcd0] leading-relaxed mb-6 ${isRTL ? 'leading-[1.8]' : ''}`}>
                    {product.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((f) => (
                      <span key={f} className="px-3 py-1.5 text-xs uppercase tracking-wider border border-[rgba(255,255,255,0.15)] text-[#b4bcd0]">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="mb-6">
                    <span className="text-caption text-white block mb-2">{isRTL ? 'مثالي لـ:' : 'IDEAL FOR:'}</span>
                    <div className="flex flex-wrap gap-2">
                      {product.industries.map((i, idx) => (
                        <span key={i} className="text-sm text-[#b4bcd0]">{i}{idx < product.industries.length - 1 ? ',' : ''}</span>
                      ))}
                    </div>
                  </div>
                  <button className={`inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-white hover:text-[#0eafff] transition-colors duration-300 group ${isRTL ? 'flex-row-reverse' : ''}`}>
                    {isRTL ? 'اطلب ورقة المواصفات' : 'REQUEST SPEC SHEET'}
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-md text-center">
          <h2 className={`text-[40px] max-md:text-[28px] font-semibold uppercase tracking-[0.02em] leading-[1.1] text-white mb-6 ${isRTL ? 'leading-[1.2]' : ''}`}>
            {isRTL ? 'هل تحتاج حلاً مخصصاً؟' : 'NEED A CUSTOM SOLUTION?'}
          </h2>
          <p className={`text-lg text-[#b4bcd0] max-w-[600px] mx-auto mb-8 ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'يمكن لفريق الهندسة لدينا تصميم وبناء روبوتات مخصصة حسب مواصفاتك وبيئة عملك الدقيقة.'
              : 'Our engineering team can design and build robots tailored to your exact specifications and operational environment.'}
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]">
            {isRTL ? 'تحدث مع مهندسينا' : 'TALK TO OUR ENGINEERS'}
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  )
}
