'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Globe, Moon, Sun, MessageCircle, ChevronDown } from 'lucide-react'
import { useTheme } from 'next-themes'

interface NavItem {
  id: string
  label: string
  url: string
  sort_order: number
}

interface NavbarProps {
  settings: Record<string, string>
  navItems: NavItem[]
}

const languages = [
  { code: 'en', label: 'English', flag: '🇿🇦' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'zu', label: 'IsiZulu', flag: '🇿🇦' },
  { code: 'sw', label: 'Kiswahili', flag: '🇰🇪' },
]

export default function Navbar({ settings, navItems }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState('en')
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const siteName = settings.site_name || 'Coffee Brew'
  const whatsappNumber = settings.whatsapp_number?.replace(/\s+/g, '') || ''
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber.replace('+', '')}` : '#'

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0d0700]/95 backdrop-blur-md shadow-lg border-b border-[#e8ddd5] dark:border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#1a0a00] dark:bg-[#c8a96e] flex items-center justify-center">
                <span className="text-[#c8a96e] dark:text-[#0d0700] font-bold text-lg font-serif">C</span>
              </div>
              <div>
                <span className="text-[#1a0a00] dark:text-white font-bold text-xl font-serif tracking-wide">
                  {siteName}
                </span>
                {settings.site_tagline && (
                  <p className="text-[#c8a96e] text-xs tracking-widest uppercase hidden sm:block">
                    {settings.site_tagline}
                  </p>
                )}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.slice(0, 7).map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    pathname === item.url
                      ? 'text-[#c8a96e] bg-[#c8a96e]/10'
                      : 'text-[#6b5c52] dark:text-gray-300 hover:text-[#1a0a00] dark:hover:text-white hover:bg-[#f5ede6] dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6b5c52] dark:text-gray-400 hover:text-[#1a0a00] dark:hover:text-white hover:bg-[#f5ede6] dark:hover:bg-white/10 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="hidden sm:flex items-center gap-1 w-9 h-9 rounded-lg text-[#6b5c52] dark:text-gray-400 hover:text-[#1a0a00] dark:hover:text-white hover:bg-[#f5ede6] dark:hover:bg-white/10 transition-colors justify-center"
                >
                  <Globe className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-900 border border-[#e8ddd5] dark:border-gray-700 rounded-xl shadow-xl p-2 min-w-[160px] z-50"
                    >
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => { setCurrentLang(lang.code); setLangOpen(false) }}
                          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                            currentLang === lang.code
                              ? 'bg-[#c8a96e]/10 text-[#c8a96e]'
                              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`}
                        >
                          <span>{lang.flag}</span>
                          {lang.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6b5c52] dark:text-gray-400 hover:text-[#1a0a00] dark:hover:text-white hover:bg-[#f5ede6] dark:hover:bg-white/10 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* WhatsApp CTA */}
              {whatsappNumber && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg text-sm font-medium hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="hidden md:inline">WhatsApp</span>
                </a>
              )}

              {/* Reserve Button */}
              <Link
                href="/reservations"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#1a0a00] dark:bg-[#c8a96e] text-[#c8a96e] dark:text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#2d1a0d] dark:hover:bg-[#b8995e] transition-colors"
              >
                Reserve
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[#6b5c52] dark:text-gray-400 hover:bg-[#f5ede6] dark:hover:bg-white/10 transition-colors"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white dark:bg-[#0d0700] border-t border-[#e8ddd5] dark:border-white/10"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.url}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      pathname === item.url
                        ? 'text-[#c8a96e] bg-[#c8a96e]/10'
                        : 'text-[#6b5c52] dark:text-gray-300 hover:text-[#1a0a00] dark:hover:text-white hover:bg-[#f5ede6] dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-[#e8ddd5] dark:border-white/10 flex gap-3">
                  {whatsappNumber && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#25D366] text-white rounded-lg text-sm font-medium"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                  )}
                  <Link
                    href="/reservations"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 flex items-center justify-center py-2.5 bg-[#1a0a00] dark:bg-[#c8a96e] text-[#c8a96e] dark:text-[#0d0700] rounded-lg text-sm font-semibold"
                  >
                    Reserve a Table
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search menu, blog, events..."
                  className="flex-1 text-gray-900 dark:text-white bg-transparent outline-none text-lg placeholder-gray-400"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-gray-500 text-sm text-center py-8">Start typing to search...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
