import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Linkedin, Twitter, Youtube, CheckCircle, MapPin, Phone, Clock } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const { t, isRTL } = useLanguage()
  const [submitted, setSubmitted] = useState(false)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    if (leftRef.current) {
      const leftX = isRTL ? 60 : -60
      gsap.fromTo(leftRef.current, { opacity: 0, x: leftX }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      })
    }
    if (rightRef.current) {
      const children = rightRef.current.querySelectorAll('.form-field')
      gsap.fromTo(children, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: rightRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      })
    }
  }, [isRTL])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const addressLines = (t('contact.address') as string).split('\n')

  return (
    <div className="pt-[72px] max-md:pt-16">
      {/* Hero */}
      <section className="relative py-32 max-md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(14,175,255,0.03)]" />
        <div className="container-lg relative z-[1] text-center">
          <span className="text-caption text-[#0eafff] block mb-4">// {t('nav.contact')}</span>
          <h1 className={`text-[80px] max-lg:text-[56px] max-md:text-[42px] font-bold uppercase tracking-[0.03em] leading-[1.0] text-white mb-6 ${isRTL ? 'leading-[1.15]' : ''}`}>
            {t('contact.contact')}
          </h1>
          <p className={`text-lg text-[#b4bcd0] max-w-[640px] mx-auto leading-relaxed ${isRTL ? 'leading-[1.8]' : ''}`}>
            {isRTL
              ? 'جاهز لتحويل عملياتك؟ فريقنا على أتم الاستعداد لمناقشة احتياجاتك من الأتمتة الروبوتية.'
              : 'Ready to transform your operations? Our team is standing by to discuss your robotic automation needs.'}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding-lg border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg">
          <div className={`grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 ${isRTL ? 'text-right' : ''}`}>
            {/* Contact Info */}
            <div ref={leftRef} className="lg:col-span-2">
              <div className="mb-8">
                <h6 className="text-base font-medium uppercase tracking-[0.08em] text-white mb-4 flex items-center gap-2">
                  <MapPin size={16} className="text-[#0eafff]" /> {t('contact.headquarters')}
                </h6>
                <p className="text-base text-[#b4bcd0] leading-relaxed">
                  {addressLines[0]}<br />{addressLines[1]}
                </p>
              </div>

              <div className="mb-8">
                <h6 className="text-base font-medium uppercase tracking-[0.08em] text-white mb-4 flex items-center gap-2">
                  <Phone size={16} className="text-[#0eafff]" /> {t('contact.contact')}
                </h6>
                <p className="text-base text-[#b4bcd0] mb-1">
                  {isRTL ? 'الهاتف: ' : 'Phone: '}<a href="tel:+966114803266" className="text-[#0eafff] hover:underline">{t('contact.phone')}</a>
                </p>
                <p className="text-base text-[#b4bcd0]">
                  {isRTL ? 'البريد: ' : 'Email: '}<a href="mailto:info@metabotfactory.com" className="text-[#0eafff] hover:underline">{t('contact.email')}</a>
                </p>
              </div>

              <div className="mb-8">
                <h6 className="text-base font-medium uppercase tracking-[0.08em] text-white mb-4 flex items-center gap-2">
                  <Clock size={16} className="text-[#0eafff]" /> {t('contact.hours')}
                </h6>
                <p className="text-base text-[#b4bcd0]">
                  {t('contact.hours_val')}
                </p>
              </div>

              <div className="mb-8">
                <h6 className="text-base font-medium uppercase tracking-[0.08em] text-white mb-4">{t('contact.follow')}</h6>
                <div className="flex items-center gap-4">
                  <a href="#" className="w-10 h-10 border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white hover:text-[#0eafff] hover:border-[#0eafff] transition-all duration-300">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white hover:text-[#0eafff] hover:border-[#0eafff] transition-all duration-300">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white hover:text-[#0eafff] hover:border-[#0eafff] transition-all duration-300">
                    <Youtube size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div ref={rightRef} className="lg:col-span-3">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle size={48} className="text-green-400 mb-6" />
                  <h4 className="text-2xl font-semibold text-white mb-4">{t('contact.success')}</h4>
                  <p className="text-[#b4bcd0] mb-8 max-w-[400px]">
                    {t('contact.success_msg')}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-medium uppercase tracking-[0.04em] text-[#0eafff] hover:text-white transition-colors duration-300"
                  >
                    {t('contact.send_another')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="form-field space-y-2">
                      <Label className="text-caption text-white">{t('contact.full_name')}</Label>
                      <Input required placeholder={t('contact.full_name_ph') as string} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] h-12" />
                    </div>
                    <div className="form-field space-y-2">
                      <Label className="text-caption text-white">{t('contact.company')}</Label>
                      <Input placeholder={t('contact.company_ph') as string} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] h-12" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="form-field space-y-2">
                      <Label className="text-caption text-white">{t('contact.email_label')}</Label>
                      <Input type="email" required placeholder={t('contact.email_ph') as string} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] h-12" />
                    </div>
                    <div className="form-field space-y-2">
                      <Label className="text-caption text-white">{t('contact.phone_label')}</Label>
                      <Input type="tel" placeholder={t('contact.phone_ph') as string} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] h-12" />
                    </div>
                  </div>

                  <div className="form-field space-y-2">
                    <Label className="text-caption text-white">{t('contact.subject')}</Label>
                    <Select required>
                      <SelectTrigger className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white h-12 focus:border-[#0eafff]">
                        <SelectValue placeholder={t('contact.subject_ph') as string} />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1f1f1f] border-[rgba(255,255,255,0.2)]">
                        {['opt.general', 'opt.product', 'opt.quote', 'opt.demo', 'opt.partnership', 'opt.investor', 'opt.careers'].map((opt) => (
                          <SelectItem key={opt} value={opt} className="text-white hover:bg-[rgba(255,255,255,0.05)] focus:bg-[rgba(255,255,255,0.05)] focus:text-white">{t(opt)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="form-field space-y-2">
                    <Label className="text-caption text-white">{t('contact.message')}</Label>
                    <Textarea required placeholder={t('contact.message_ph') as string} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:border-[#0eafff] min-h-[120px] resize-y" />
                  </div>

                  <div className="form-field flex items-start gap-3">
                    <Checkbox id="privacy-contact" required className="mt-1 border-[rgba(255,255,255,0.2)] data-[state=checked]:bg-[#0eafff] data-[state=checked]:border-[#0eafff]" />
                    <Label htmlFor="privacy-contact" className="text-sm text-[#b4bcd0] cursor-pointer leading-relaxed">
                      {t('contact.privacy')}
                    </Label>
                  </div>

                  <div className="form-field">
                    <button type="submit" className="w-full md:w-auto px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]">
                      {t('contact.send')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
