import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Target, Eye, Award, Users, Globe, Cpu } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { useLanguage } from '@/contexts/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const valuesEn = [
  { icon: Target, title: 'MISSION', desc: 'To engineer intelligent robotic systems that transform how organizations operate, creating a more efficient, safe, and connected world through precision automation.' },
  { icon: Eye, title: 'VISION', desc: "To be the Middle East's premier robotics manufacturer, recognized globally for innovation, quality, and the transformative impact of our intelligent automation solutions." },
  { icon: Award, title: 'EXCELLENCE', desc: 'Every robot we build undergoes rigorous testing and quality assurance. We maintain ISO 9001 certification and adhere to the highest international manufacturing standards.' },
  { icon: Users, title: 'PARTNERSHIP', desc: 'We work alongside our clients as strategic partners, understanding their unique challenges and co-creating solutions that deliver measurable operational impact.' },
  { icon: Globe, title: 'SUSTAINABILITY', desc: 'Our robots are designed for energy efficiency and longevity, reducing waste and environmental impact while maximizing operational return on investment.' },
  { icon: Cpu, title: 'INNOVATION', desc: "We invest 25% of revenue annually in R&D, continuously pushing the boundaries of what's possible in robotics, AI, and autonomous systems." },
]

const valuesAr = [
  { icon: Target, title: 'المهمة', desc: 'تصميم أنظمة روبوتية ذكية تحول طريقة عمل المؤسسات، لخلق عالم أكثر كفاءة وأماناً وترابطاً من خلال الأتمتة الدقيقة.' },
  { icon: Eye, title: 'الرؤية', desc: 'أن نكون الشركة الرائدة في تصنيع الروبوتات في الشرق الأوسط، معترفاً بها عالمياً للابتكار والجودة والتأثير التحويلي لحلول الأتمتة الذكية.' },
  { icon: Award, title: 'التميز', desc: 'كل روبوت نبنيه يخضع لاختبارات دقيقة وضمان جودة صارم. نحتفظ بشهادة الآيزو 9001 ونتمسك بأعلى معايير التصنيع الدولية.' },
  { icon: Users, title: 'الشراكة', desc: 'نعمل إلى جانب عملائنا كشركاء استراتيجيين، نفهم تحدياتهم الفريدة ونشترك في إنشاء حلول تقدم تأثيراً تشغيلياً قابلاً للقياس.' },
  { icon: Globe, title: 'الاستدامة', desc: 'تم تصميم روبوتاتنا لكفاءة الطاقة والعمر الطويل، مما يقلل النفايات والأثر البيئي مع تعظيم العائد على الاستثمار التشغيلي.' },
  { icon: Cpu, title: 'الابتكار', desc: 'نستثمر 25% من الإيرادات سنوياً في البحث والتطوير، وندفع باستمرار حدود ما هو ممكن في الروبوتات والذكاء الاصطناعي والأنظمة المستقلة.' },
]

const leadersEn = [
  { name: 'AHMED AL-RASHID', role: 'CHIEF EXECUTIVE OFFICER' },
  { name: 'SARAH AL-OMARI', role: 'CHIEF TECHNOLOGY OFFICER' },
  { name: 'KHALID BIN FAHAD', role: 'CHIEF OPERATIONS OFFICER' },
]

const leadersAr = [
  { name: 'أحمد الراشد', role: 'الرئيس التنفيذي' },
  { name: 'سارة العمري', role: 'المدير التقني' },
  { name: 'خالد بن فهد', role: 'المدير التشغيلي' },
]

export default function About() {
  const { lang, isRTL, t } = useLanguage()
  const certsRef = useRef<HTMLDivElement>(null)

  const values = lang === 'en' ? valuesEn : valuesAr
  const leaders = lang === 'en' ? leadersEn : leadersAr

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !certsRef.current) return

    const items = certsRef.current.querySelectorAll('.value-card')
    gsap.fromTo(items, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: certsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
    })
  }, [])

  return (
    <div className="pt-[72px] max-md:pt-16">
      {/* Hero */}
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {t('nav.about')}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {isRTL ? 'نصمم المستقبل' : 'ENGINEERING THE'}<br />{isRTL ? '' : 'FUTURE'}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'مصنع ميتا بوت هو شركة رائدة في تصنيع الروبوتات وأتمتة الذكاء الاصطناعي مقرها الرياض، المملكة العربية السعودية. نجمع بين الهندسة العالمية المستوى والذكاء الاصطناعي المتطور لتقديم حلول الأتمتة الذكية.'
              : 'Meta Bot Factory is a premier robotics manufacturing company headquartered in Riyadh, Saudi Arabia. We combine world-class engineering with cutting-edge AI to deliver intelligent automation solutions.'}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isRTL ? 'lg:direction-rtl' : ''}`}>
            <div className={isRTL ? 'text-right' : ''}>
              <h2 className={`text-[40px] max-md:text-[28px] font-semibold uppercase tracking-[0.02em] leading-[1.1] text-white mb-6 ${isRTL ? 'leading-[1.2]' : ''}`}>
                {isRTL ? 'قصتنا' : 'OUR STORY'}
              </h2>
              <div className={`space-y-4 text-[#b4bcd0] leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
                {isRTL ? (
                  <>
                    <p>تأسست ميتا بوت فاكتوري عام 2018 في حي الملقا بالرياض وفي حي طيبة بجدة، من رؤية تتمثل في تموضع المملكة العربية السعودية كرائدة عالمية في تصنيع الروبوتات والأتمتة الذكية.</p>
                    <p>ما بدأ كفريق صغير من المهندسين المتحمسين نما ليصبح مؤسسة ذات مستوى عالمي تضم أكثر من 400 موظف ومنشآت تصنيع متطورة ومحفظة من الحلول الروبوتية تم نشرها عبر 25 دولة.</p>
                    <p>لقد تم دفع رحلتنا بالالتزام الثابت بالدقة والابتكار والشراكة. كل روبوت يغادر أرضية مصنعنا يمثل تفانينا في دفع حدود ما هو ممكن في تكنولوجيا الأتمتة.</p>
                    <p>اليوم، تقف ميتا بوت فاكتوري كشريك استراتيجي للحكومات والمؤسسات والمؤسسات في جميع أنحاء الشرق الأوسط وما وراءه — حيث تقدم حلول روبوتية مخصصة تحول العمليات وتعزز السلامة وتقود عائد استثمار قابلاً للقياس.</p>
                  </>
                ) : (
                  <>
                    <p>Founded in 2018 in Al Malqa District, Riyadh and Al Taybah District, Jeddah, Meta Bot Factory was born from a vision to position Saudi Arabia as a global leader in robotics manufacturing and intelligent automation.</p>
                    <p>What began as a small team of passionate engineers has grown into a world-class organization with over 400 employees, state-of-the-art manufacturing facilities, and a portfolio of robotic solutions deployed across 25 countries.</p>
                    <p>Our journey has been driven by a relentless commitment to precision, innovation, and partnership. Every robot that leaves our factory floor represents our dedication to pushing the boundaries of what's possible in automation technology.</p>
                    <p>Today, Meta Bot Factory stands as a strategic partner to governments, enterprises, and institutions across the Middle East and beyond — delivering custom robotic solutions that transform operations, enhance safety, and drive measurable ROI.</p>
                  </>
                )}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.1)]">
              <img src="/images/about-robot.jpg" alt="Meta Bot Factory" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <SectionHeader label={isRTL ? '// قيمنا' : '// OUR VALUES'} heading={isRTL ? 'ما يدفعنا للأمام' : 'WHAT DRIVES US FORWARD'} />
          <div ref={certsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="value-card border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] p-8 group hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-[2px] bg-[#0eafff] mb-6" />
                <v.icon size={32} className="text-[#0eafff] mb-6" strokeWidth={1.5} />
                <h5 className="text-xl font-semibold text-white mb-4 tracking-[0.01em]">{v.title}</h5>
                <p className="text-sm text-[#b4bcd0] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <SectionHeader label={isRTL ? '// القيادة' : '// LEADERSHIP'} heading={isRTL ? 'تعرف على فريقنا التنفيذي' : 'MEET OUR EXECUTIVE TEAM'} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <div key={leader.name} className="border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0eafff]/20 to-[#171717] flex items-center justify-center">
                  <Users size={32} className="text-[#0eafff]" />
                </div>
                <h5 className="text-xl font-semibold text-white mb-2">{leader.name}</h5>
                <p className="text-caption text-[#b4bcd0]">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
