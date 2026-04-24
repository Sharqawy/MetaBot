import { createContext, useContext, useState, useCallback, type ReactNode, useEffect } from 'react'

type Language = 'en' | 'ar'

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: string) => string | string[]
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('mbf-lang')
    return (saved as Language) || 'en'
  })

  const isRTL = lang === 'ar'

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang)
    localStorage.setItem('mbf-lang', newLang)
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = newLang
  }, [])

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [isRTL, lang])

  const t = useCallback(
    (key: string): string | string[] => {
      const value = translations[lang][key]
      return value ?? key
    },
    [lang]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

const translations: Record<Language, Record<string, string | string[]>> = {
  en: {
    // Nav
    'nav.about': 'ABOUT',
    'nav.products': 'PRODUCTS',
    'nav.industries': 'INDUSTRIES',
    'nav.solutions': 'SOLUTIONS',
    'nav.projects': 'PROJECTS',
    'nav.contact': 'CONTACT',
    'nav.request_quote': 'REQUEST QUOTE',

    // Hero
    'hero.label': '// META BOT FACTORY',
    'hero.line1': 'ENGINEERING THE',
    'hero.line2': 'FUTURE OF',
    'hero.line3': 'ROBOTICS',
    'hero.subtitle': 'PRECISION MANUFACTURING. AI-POWERED AUTOMATION. STRATEGIC PARTNERSHIPS FOR ENTERPRISES AND GOVERNMENTS ACROSS THE MIDDLE EAST.',
    'hero.cta1': 'EXPLORE SOLUTIONS',
    'hero.cta2': 'REQUEST A QUOTE',

    // About
    'about.label': '// ABOUT US',
    'about.heading': 'PRECISION ENGINEERING FOR A NEW ERA OF INTELLIGENCE',
    'about.p1': 'Meta Bot Factory is a premier robotics manufacturing and intelligent automation company headquartered in the Kingdom of Saudi Arabia. We design, engineer, and manufacture advanced robotic systems that transform how enterprises and governments operate.',
    'about.p2': 'From reception robots that welcome guests with AI-powered interaction to industrial automation systems that optimize entire factory floors, our solutions combine cutting-edge hardware with proprietary artificial intelligence. Every robot we build is engineered for precision, reliability, and seamless integration into your existing operations.',
    'about.cta': 'LEARN MORE ABOUT US',

    // Capabilities
    'capabilities.label': '// OUR CAPABILITIES',
    'capabilities.heading': 'BUILT FOR PRECISION. DESIGNED FOR SCALE.',
    'cap.design.title': 'DESIGN & ENGINEERING',
    'cap.design.desc': 'Custom robot design from concept to prototype. Our engineering team works with your specifications to create robotic solutions tailored to your exact operational requirements, environment, and performance goals.',
    'cap.manufacturing.title': 'MANUFACTURING',
    'cap.manufacturing.desc': 'State-of-the-art production facilities with precision CNC machining, 3D printing, and automated assembly. Every component is manufactured to exacting tolerances with comprehensive quality control at every stage.',
    'cap.ai.title': 'AI & SOFTWARE INTEGRATION',
    'cap.ai.desc': 'Proprietary artificial intelligence systems power every robot we build. From computer vision and natural language processing to predictive maintenance and autonomous navigation — our software makes hardware intelligent.',

    // Products
    'products.label': '// OUR PRODUCTS',
    'products.heading': 'ROBOTS BUILT FOR REAL-WORLD IMPACT',
    'product.reception.name': 'RECEPTION ROBOT',
    'product.reception.desc': 'AI-powered humanoid receptionist with natural language processing, facial recognition, and multi-language support. Perfect for hotels, government offices, and corporate headquarters.',
    'product.security.name': 'SECURITY PATROL ROBOT',
    'product.security.desc': 'Autonomous 24/7 security patrol with real-time threat detection, thermal imaging, and instant alert systems. Ideal for airports, industrial facilities, and critical infrastructure.',
    'product.warehouse.name': 'WAREHOUSE ROBOT',
    'product.warehouse.desc': 'Autonomous mobile robot for inventory management, order fulfillment, and logistics optimization. Integrates seamlessly with existing warehouse management systems.',
    'products.view_all': 'VIEW ALL PRODUCTS',

    // Solutions
    'solutions.label': '// SOLUTIONS',
    'solutions.heading': 'END-TO-END INTELLIGENT AUTOMATION',
    'solution.industrial.title': 'INDUSTRIAL AUTOMATION SYSTEMS',
    'solution.industrial.desc': 'Complete factory automation solutions integrating robotic arms, conveyor systems, quality inspection, and AI-powered process optimization. Transform your production line into a fully autonomous, data-driven operation with our turnkey industrial systems.',
    'solution.industrial.cta': 'DISCOVER INDUSTRIAL SOLUTIONS',
    'solution.custom.title': 'CUSTOM ROBOTICS DEVELOPMENT',
    'solution.custom.desc': 'Bespoke robotic solutions engineered from the ground up. Whether you need a specialized surgical assistant, a hazardous environment explorer, or a unique manufacturing tool — our team designs and builds robots for your exact mission.',
    'solution.maintenance.title': 'MAINTENANCE & SUPPORT',
    'solution.maintenance.desc': 'Comprehensive lifecycle support including preventive maintenance, software updates, remote diagnostics, and 24/7 technical assistance. Our global service network ensures your robots operate at peak performance around the clock.',

    // Industries
    'industries.label': '// INDUSTRIES WE SERVE',
    'industries.heading': 'TRANSFORMING OPERATIONS ACROSS SECTORS',
    'industry.government': 'GOVERNMENT & SMART CITIES',
    'industry.healthcare': 'HEALTHCARE & HOSPITALS',
    'industry.logistics': 'LOGISTICS & WAREHOUSING',
    'industries.explore': 'EXPLORE ALL INDUSTRIES',

    // Stats
    'stat.robots': 'ROBOTS DEPLOYED',
    'stat.clients': 'ENTERPRISE CLIENTS',
    'stat.countries': 'COUNTRIES SERVED',
    'stat.uptime': 'SUPPORT UPTIME',

    // Case Studies
    'cases.label': '// CASE STUDIES',
    'cases.heading': 'PROVEN RESULTS. REAL IMPACT.',
    'case.airport.client': 'KING KHALID INTERNATIONAL AIRPORT',
    'case.airport.title': 'AUTONOMOUS SECURITY PATROL SYSTEM',
    'case.airport.desc': 'Deployed a fleet of 12 security patrol robots across 450,000 sqm of airport facilities. Achieved 40% reduction in security response time and 24/7 autonomous perimeter monitoring with zero blind spots.',
    'case.hospital.client': 'SAUDI GERMAN HOSPITAL',
    'case.hospital.title': 'MEDICAL ASSISTANT ROBOT FLEET',
    'case.hospital.desc': 'Implemented 8 medical assistant robots across 6 hospital departments for patient transport, medication delivery, and remote consultation support. Reduced nursing staff walking time by 60% and improved medication delivery accuracy to 99.97%.',
    'cases.view_all': 'VIEW ALL PROJECTS',

    // CTA Banner
    'cta.heading': 'READY TO AUTOMATE YOUR OPERATIONS?',
    'cta.subtitle': "Let's discuss how Meta Bot Factory can design, build, and deploy the robotic solution your organization needs.",
    'cta.btn1': 'REQUEST A QUOTE',
    'cta.btn2': 'BOOK A DEMO',

    // Contact
    'contact.label': '// GET IN TOUCH',
    'contact.heading': "LET'S BUILD THE FUTURE TOGETHER",
    'contact.headquarters': 'HEADQUARTERS',
    'contact.address': 'Al Malqa District, Riyadh\nAl Taybah District, Jeddah, KSA',
    'contact.contact': 'CONTACT',
    'contact.phone': '+966 11 480 3266',
    'contact.email': 'info@metabotfactory.com',
    'contact.hours': 'BUSINESS HOURS',
    'contact.hours_val': 'Sunday – Thursday: 8:00 AM – 6:00 PM KSA',
    'contact.follow': 'FOLLOW US',
    'contact.full_name': 'FULL NAME *',
    'contact.full_name_ph': 'Enter your full name',
    'contact.company': 'COMPANY NAME',
    'contact.company_ph': 'Enter your company name',
    'contact.email_label': 'EMAIL ADDRESS *',
    'contact.email_ph': 'Enter your email',
    'contact.phone_label': 'PHONE NUMBER',
    'contact.phone_ph': 'Enter your phone number',
    'contact.subject': 'SUBJECT *',
    'contact.subject_ph': 'Select a subject',
    'contact.message': 'MESSAGE *',
    'contact.message_ph': 'Tell us about your project or inquiry...',
    'contact.privacy': 'I agree to the Privacy Policy and consent to being contacted regarding my inquiry.',
    'contact.send': 'SEND MESSAGE',
    'contact.success': 'MESSAGE SENT SUCCESSFULLY',
    'contact.success_msg': 'Thank you for reaching out. Our team will review your inquiry and respond within 24 business hours.',
    'contact.send_another': 'SEND ANOTHER MESSAGE',

    // Footer
    'footer.tagline': 'PRECISION BEYOND LIMITS',
    'footer.desc': 'Meta Bot Factory is a leading robotics manufacturing and intelligent automation company based in the Kingdom of Saudi Arabia, serving enterprises and governments across the Middle East.',
    'footer.quick_links': 'QUICK LINKS',
    'footer.services': 'SERVICES',
    'footer.copyright': '2025 META BOT FACTORY. ALL RIGHTS RESERVED.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.back_top': 'BACK TO TOP',

    // Form options
    'opt.general': 'General Inquiry',
    'opt.product': 'Product Information',
    'opt.quote': 'Request a Quote',
    'opt.demo': 'Book a Demo',
    'opt.partnership': 'Partnership Opportunity',
    'opt.investor': 'Investor Relations',
    'opt.careers': 'Careers',

    // Misc
    'view_details': 'VIEW DETAILS',
    'explore': 'EXPLORE',
    'read_case': 'READ FULL CASE',
  },
  ar: {
    // Nav
    'nav.about': 'من نحن',
    'nav.products': 'المنتجات',
    'nav.industries': 'القطاعات',
    'nav.solutions': 'الحلول',
    'nav.projects': 'المشاريع',
    'nav.contact': 'اتصل بنا',
    'nav.request_quote': 'اطلب عرض سعر',

    // Hero
    'hero.label': '// ميتا بوت فاكتوري',
    'hero.line1': 'نصمم',
    'hero.line2': 'مستقبل',
    'hero.line3': 'الروبوتات',
    'hero.subtitle': 'تصنيع دقيق. أتمتة مدعومة بالذكاء الاصطناعي. شراكات استراتيجية للمؤسسات والحكومات في جميع أنحاء الشرق الأوسط.',
    'hero.cta1': 'استكشف الحلول',
    'hero.cta2': 'اطلب عرض سعر',

    // About
    'about.label': '// من نحن',
    'about.heading': 'هندسة الدقة لعصر جديد من الذكاء',
    'about.p1': 'مصنع ميتا بوت هو شركة رائدة في تصنيع الروبوتات وأتمتة الذكاء الاصطناعي مقرها في المملكة العربية السعودية. نصمم ونطور ونصنع أنظمة روبوتية متقدمة تحول طريقة عمل المؤسسات والحكومات.',
    'about.p2': 'من روبوتات الاستقبال التي ترحب بالضيوف بتفاعل مدعوم بالذكاء الاصطناعي إلى أنظمة الأتمتة الصناعية التي تحسن كامل أرضيات المصانع، تجمع حلولنا بين الأجهزة المتطورة والذكاء الاصطناعي الاحتكاري. كل روبوت نبنيه مصمم للدقة والموثوقية والتكامل السلس في عملياتك الحالية.',
    'about.cta': 'تعرف أكثر علينا',

    // Capabilities
    'capabilities.label': '// قدراتنا',
    'capabilities.heading': 'مبني على الدقة. مصمم للتوسع.',
    'cap.design.title': 'التصميم والهندسة',
    'cap.design.desc': 'تصميم روبوتات مخصصة من الفكرة إلى النموذج الأولي. يعمل فريق الهندسة لدينا مع مواصفاتك لإنشاء حلول روبوتية مخصصة لمتطلباتك التشغيلية الدقيقة وبيئة عملك وأهداف أدائك.',
    'cap.manufacturing.title': 'التصنيع',
    'cap.manufacturing.desc': 'منشآت إنتاج متطورة مع التشغيل الآلي الدقيق، الطباعة ثلاثية الأبعاد، والتجميع الآلي. كل مكون يتم تصنيعه بدرجات تحمل دقيقة مع رقابة جودة شاملة في كل مرحلة.',
    'cap.ai.title': 'الذكاء الاصطناعي وتكامل البرمجيات',
    'cap.ai.desc': 'تدعم أنظمة الذكاء الاصطناعي الاحتكارية كل روبوت نبنيه. من رؤية الكمبيوتر ومعالجة اللغة الطبيعية إلى الصيانة التنبؤية والملاحة المستقلة — برمجياتنا تجعل الأجهزة ذكية.',

    // Products
    'products.label': '// منتجاتنا',
    'products.heading': 'روبوتات مبنية للتأثير في العالم الحقيقي',
    'product.reception.name': 'روبوت الاستقبال',
    'product.reception.desc': 'روبوت استقبال بشري مدعوم بالذكاء الاصطناعي مع معالجة اللغة الطبيعية والتعرف على الوجوه ودعم متعدد اللغات. مثالي للفنادق والمكاتب الحكومية والمقرات الرئيسية للشركات.',
    'product.security.name': 'روبوت الدورية الأمنية',
    'product.security.desc': 'دورية أمنية مستقلة على مدار 24/7 مع كشف التهديدات في الوقت الفعلي والتصوير الحراري وأنظمة الإنذار الفورية. مثالي للمطارات والمنشآت الصناعية والبنية التحتية الحيوية.',
    'product.warehouse.name': 'روبوت المستودع',
    'product.warehouse.desc': 'روبوت جوّال مستقل لإدارة المخزون وإتمام الطلبات وتحسين اللوجستيات. يتكامل بسلاسة مع أنظمة إدارة المستودعات الموجودة.',
    'products.view_all': 'عرض جميع المنتجات',

    // Solutions
    'solutions.label': '// الحلول',
    'solutions.heading': 'أتمتة ذكية شاملة من البداية إلى النهاية',
    'solution.industrial.title': 'أنظمة الأتمتة الصناعية',
    'solution.industrial.desc': 'حلول أتمتة المصانع الكاملة تجمع بين الذراع الروبوتية وأنظمة النقل والتفتيش الجودة والتحسين المدعوم بالذكاء الاصطناعي. حوّل خط الإنتاج الخاص بك إلى عملية مستقلة ومدفوعة بالبيانات مع أنظمتنا الصناعية الجاهزة.',
    'solution.industrial.cta': 'اكتشف الحلول الصناعية',
    'solution.custom.title': 'تطوير الروبوتات المخصصة',
    'solution.custom.desc': 'حلول روبوتية مخصصة مصممة من الألف إلى الياء. سواء كنت تحتاج إلى مساعد جراحي متخصص، أو مستكشف بيئات خطرة، أو أداة تصنيع فريدة — يقوم فريقنا بتصميم وبناء الروبوتات لمهمتك الدقيقة.',
    'solution.maintenance.title': 'الصيانة والدعم',
    'solution.maintenance.desc': 'دعم شامل لدورة الحياة يشمل الصيانة الوقائية وتحديثات البرمجيات والتشخيص عن بُعد والمساعدة الفنية على مدار 24/7. تضمن شبكة خدماتنا العالمية أن روبوتاتك تعمل بأقصى أداء على مدار الساعة.',

    // Industries
    'industries.label': '// القطاعات التي نخدمها',
    'industries.heading': 'تحويل العمليات عبر القطاعات',
    'industry.government': 'الحكومة والمدن الذكية',
    'industry.healthcare': 'الرعاية الصحية والمستشفيات',
    'industry.logistics': 'اللوجستيات والمستودعات',
    'industries.explore': 'استكشف جميع القطاعات',

    // Stats
    'stat.robots': 'روبوت تم نشره',
    'stat.clients': 'عميل مؤسسي',
    'stat.countries': 'دولة يتم الخدمة بها',
    'stat.uptime': 'وقت تشغيل الدعم',

    // Case Studies
    'cases.label': '// دراسات الحالة',
    'cases.heading': 'نتائج مثبتة. تأثير حقيقي.',
    'case.airport.client': 'مطار الملك خالد الدولي',
    'case.airport.title': 'نظام الدورية الأمنية المستقل',
    'case.airport.desc': 'تم نشر أسطول من 12 روبوت دورية أمنية عبر 450,000 متر مربع من مرافق المطار. تم تحقيق تقليل بنسبة 40% في وقت الاستجابة الأمنية والمراقبة المستقلة للمحيط على مدار 24/7 بدون نقاط عمياء.',
    'case.hospital.client': 'مستشفى السعودي الألماني',
    'case.hospital.title': 'أسطول الروبوتات المساعدة الطبية',
    'case.hospital.desc': 'تم تنفيذ 8 روبوتات مساعدة طبية عبر 6 أقسام في المستشفى لنقل المرضى وتوصيل الأدوية ودعم الاستشارة عن بُعد. تم تقليل وقت مشي طاقم التمريض بنسبة 60% وتحسين دقة توصيل الأدوية إلى 99.97%.',
    'cases.view_all': 'عرض جميع المشاريع',

    // CTA Banner
    'cta.heading': 'هل أنت جاهز لأتمتة عملياتك؟',
    'cta.subtitle': 'دعنا نناقش كيف يمكن لمصنع ميتا بوت تصميم وبناء ونشر الحل الروبوتي الذي تحتاجه مؤسستك.',
    'cta.btn1': 'اطلب عرض سعر',
    'cta.btn2': 'احجز عرض تجريبي',

    // Contact
    'contact.label': '// تواصل معنا',
    'contact.heading': 'لنبني المستقبل معاً',
    'contact.headquarters': 'المقر الرئيسي',
    'contact.address': 'حي الملقا، الرياض\nحي طيبة، جدة، المملكة العربية السعودية',
    'contact.contact': 'تواصل معنا',
    'contact.phone': '+966 11 480 3266',
    'contact.email': 'info@metabotfactory.com',
    'contact.hours': 'ساعات العمل',
    'contact.hours_val': 'الأحد – الخميس: 8:00 ص – 6:00 م بتوقيت السعودية',
    'contact.follow': 'تابعنا',
    'contact.full_name': 'الاسم الكامل *',
    'contact.full_name_ph': 'أدخل اسمك الكامل',
    'contact.company': 'اسم الشركة',
    'contact.company_ph': 'أدخل اسم شركتك',
    'contact.email_label': 'البريد الإلكتروني *',
    'contact.email_ph': 'أدخل بريدك الإلكتروني',
    'contact.phone_label': 'رقم الهاتف',
    'contact.phone_ph': 'أدخل رقم هاتفك',
    'contact.subject': 'الموضوع *',
    'contact.subject_ph': 'اختر موضوعاً',
    'contact.message': 'الرسالة *',
    'contact.message_ph': 'أخبرنا عن مشروعك أو استفسارك...',
    'contact.privacy': 'أوافق على سياسة الخصوصية وأوافق على التواصل معي بخصوص استفساري.',
    'contact.send': 'إرسال الرسالة',
    'contact.success': 'تم إرسال الرسالة بنجاح',
    'contact.success_msg': 'شكراً لتواصلك معنا. سيراجع فريقنا استفسارك وسيرد خلال 24 ساعة عمل.',
    'contact.send_another': 'إرسال رسالة أخرى',

    // Footer
    'footer.tagline': 'دقة تتجاوز الحدود',
    'footer.desc': 'مصنع ميتا بوت هو شركة رائدة في تصنيع الروبوتات وأتمتة الذكاء الاصطناعي مقرها في المملكة العربية السعودية، تخدم المؤسسات والحكومات في جميع أنحاء الشرق الأوسط.',
    'footer.quick_links': 'روابط سريعة',
    'footer.services': 'الخدمات',
    'footer.copyright': '2025 مصنع ميتا بوت. جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.back_top': 'العودة للأعلى',

    // Form options
    'opt.general': 'استفسار عام',
    'opt.product': 'معلومات المنتج',
    'opt.quote': 'طلب عرض سعر',
    'opt.demo': 'حجز عرض تجريبي',
    'opt.partnership': 'فرصة شراكة',
    'opt.investor': 'علاقات المستثمرين',
    'opt.careers': 'الوظائف',

    // Misc
    'view_details': 'عرض التفاصيل',
    'explore': 'استكشف',
    'read_case': 'اقرأ الدراسة الكاملة',
  },
}
