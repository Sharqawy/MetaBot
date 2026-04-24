import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Youtube, ArrowUp } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const serviceLinks = [
  'Custom Robotics',
  'AI Integration',
  'Maintenance',
  'Training',
  'Consulting',
]

const serviceLinksAr = [
  'الروبوتات المخصصة',
  'تكامل الذكاء الاصطناعي',
  'الصيانة',
  'التدريب',
  'الاستشارات',
]

export default function Footer() {
  const { t, isRTL, lang } = useLanguage()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { label: lang === 'en' ? 'Home' : 'الرئيسية', href: '/' },
    { label: t('nav.about') as string, href: '/about' },
    { label: t('nav.products') as string, href: '/products' },
    { label: lang === 'en' ? 'Pricing' : 'الأسعار', href: '/pricing' },
    { label: t('nav.industries') as string, href: '/industries' },
    { label: t('nav.solutions') as string, href: '/solutions' },
    { label: t('nav.projects') as string, href: '/projects' },
  ]

  const services = lang === 'en' ? serviceLinks : serviceLinksAr

  return (
    <footer className="relative z-[1] bg-[#171717] border-t border-[rgba(255,255,255,0.1)]">
      <div className={`container-lg py-[120px] max-md:py-16 ${isRTL ? 'text-right' : ''}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                <path d="M20 4L8 12v16l12 8 12-8V12L20 4z" stroke="white" strokeWidth="1.5" fill="none" />
                <path d="M20 4L8 12l12 4 12-4L20 4z" stroke="white" strokeWidth="1" fill="rgba(255,255,255,0.05)" />
                <path d="M20 20v16" stroke="white" strokeWidth="1" />
                <path d="M8 12v16l12 8" stroke="white" strokeWidth="1" />
                <path d="M32 12v16l-12 8" stroke="white" strokeWidth="1" />
                <circle cx="16" cy="14" r="1.5" fill="#0eafff" />
                <circle cx="24" cy="14" r="1.5" fill="#0eafff" />
              </svg>
              <div>
                <span className="text-label text-white block">META BOT</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-[#b4bcd0]">FACTORY</span>
              </div>
            </Link>
            <p className="text-caption text-[#0eafff] mb-4">{t('footer.tagline')}</p>
            <p className="text-sm text-[#b4bcd0] leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-caption text-white mb-6">{t('footer.quick_links')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#b4bcd0] hover:text-[#0eafff] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-caption text-white mb-6">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-[#b4bcd0] hover:text-[#0eafff] transition-colors duration-300 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-caption text-white mb-6">{t('contact.contact')}</h4>
            <div className="space-y-3 text-sm text-[#b4bcd0]">
              <p>{t('contact.address')?.toString().split('\n')[0]}</p>
              <p>{t('contact.address')?.toString().split('\n')[1]}</p>
              <p className="pt-2">
                <a href="tel:+966114803266" className="hover:text-[#0eafff] transition-colors">
                  {t('contact.phone')}
                </a>
              </p>
              <p>
                <a href="mailto:info@metabotfactory.com" className="hover:text-[#0eafff] transition-colors">
                  {t('contact.email')}
                </a>
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-white hover:text-[#0eafff] transition-colors duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#0eafff] transition-colors duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#0eafff] transition-colors duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[rgba(255,255,255,0.1)]">
        <div className="container-lg py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#b4bcd0] uppercase tracking-wider">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-6 text-xs text-[#b4bcd0]">
            <span className="hover:text-white transition-colors cursor-pointer">{t('footer.privacy')}</span>
            <span className="hover:text-white transition-colors cursor-pointer">{t('footer.terms')}</span>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[#b4bcd0] uppercase tracking-wider hover:text-[#0eafff] transition-colors duration-300"
          >
            {t('footer.back_top')}
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
