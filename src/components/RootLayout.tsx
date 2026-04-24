import { Outlet } from 'react-router-dom'
import { LanguageProvider } from '@/contexts/LanguageContext'
import PersistentGrid from './PersistentGrid'
import Header from './Header'
import Footer from './Footer'
import { useState } from 'react'

export default function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-mbf-bg text-white font-outfit">
        <PersistentGrid />
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main className="relative z-[1]">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
