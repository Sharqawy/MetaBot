import { useEffect, useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronRight, Globe } from 'lucide-react'
import gsap from 'gsap'
import { useLanguage } from '@/contexts/LanguageContext'

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export default function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const headerRef = useRef<HTMLElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const { lang, setLang, t, isRTL } = useLanguage()

  const navLinks = [
    { label: t('nav.about') as string, href: '/about' },
    { label: t('nav.products') as string, href: '/products' },
    { label: lang === 'en' ? 'PRICING' : 'الأسعار', href: '/pricing' },
    { label: t('nav.industries') as string, href: '/industries' },
    { label: t('nav.solutions') as string, href: '/solutions' },
    { label: t('nav.projects') as string, href: '/projects' },
    { label: t('nav.contact') as string, href: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' }
      )
    }
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (menuOpen) {
        document.body.style.overflow = 'hidden'
        gsap.fromTo(
          mobileMenuRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        )
        const items = mobileMenuRef.current.querySelectorAll('.mobile-nav-item')
        const fromX = isRTL ? 30 : -30
        gsap.fromTo(
          items,
          { opacity: 0, x: fromX },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', delay: 0.1 }
        )
      } else {
        document.body.style.overflow = ''
      }
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, isRTL])

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[100] h-[72px] max-md:h-16 flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(23,23,23,0.95)] backdrop-blur-[10px] border-b border-[rgba(255,255,255,0.1)]'
            : 'bg-transparent'
        }`}
      >
        <div className="container-xl w-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 relative flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                <path d="M20 4L8 12v16l12 8 12-8V12L20 4z" stroke="white" strokeWidth="1.5" fill="none" />
                <path d="M20 4L8 12l12 4 12-4L20 4z" stroke="white" strokeWidth="1" fill="rgba(255,255,255,0.05)" />
                <path d="M20 20v16" stroke="white" strokeWidth="1" />
                <path d="M8 12v16l12 8" stroke="white" strokeWidth="1" />
                <path d="M32 12v16l-12 8" stroke="white" strokeWidth="1" />
                <circle cx="16" cy="14" r="1.5" fill="#0eafff" />
                <circle cx="24" cy="14" r="1.5" fill="#0eafff" />
                <path d="M17 17.5c1 0.5 2 0.5 3 0s2-0.5 3 0" stroke="#0eafff" strokeWidth="0.8" fill="none" />
              </svg>
            </div>
            <span className="text-label text-white hidden sm:inline">
              META BOT FACTORY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative text-sm font-medium uppercase tracking-[0.04em] transition-colors duration-300 hover:text-[#0eafff] group ${
                  location.pathname === link.href ? 'text-[#0eafff]' : 'text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 ${isRTL ? 'right-0' : 'left-0'} h-[2px] bg-[#0eafff] transition-all duration-300 ${
                    location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white hover:text-[#0eafff] border border-[rgba(255,255,255,0.2)] hover:border-[#0eafff] transition-all duration-300"
              aria-label="Toggle language"
            >
              <Globe size={14} />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-6 py-3 border border-[#0eafff] text-[#0eafff] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-[#0eafff] hover:text-[#171717]"
            >
              {t('nav.request_quote')}
            </Link>
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-[50] bg-[rgba(23,23,23,0.97)] backdrop-blur-[20px] flex flex-col items-center justify-center"
        >
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="mobile-nav-item text-3xl max-md:text-2xl font-semibold uppercase tracking-[0.02em] text-white hover:text-[#0eafff] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className={`absolute -bottom-1 ${isRTL ? 'right-0' : 'left-0'} w-0 h-[2px] bg-[#0eafff] transition-all duration-300 group-hover:w-full`} />
              </Link>
            ))}
          </nav>

          {/* Mobile Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="mobile-nav-item mt-8 flex items-center gap-2 px-6 py-3 text-white hover:text-[#0eafff] border border-[rgba(255,255,255,0.2)] hover:border-[#0eafff] transition-all duration-300"
          >
            <Globe size={18} />
            <span className="text-sm font-medium uppercase">{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <Link
            to="/contact"
            className="mobile-nav-item mt-8 inline-flex items-center gap-2 px-8 py-4 bg-[#0eafff] text-[#171717] text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-300 hover:bg-transparent hover:text-[#0eafff] border border-[#0eafff]"
          >
            {t('nav.request_quote')}
            <ChevronRight size={16} />
          </Link>
        </div>
      )}
    </>
  )
}
