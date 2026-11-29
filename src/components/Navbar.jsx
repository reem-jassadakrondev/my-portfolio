import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { LanguageToggle } from './LanguageToggle'

const sectionIds = ['work', 'pricing', 'process', 'about']

export function Navbar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // On Home: smooth-scroll to the section. Elsewhere: route to /#id and let Home scroll.
  const goTo = (id) => (e) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    if (pathname === '/') {
      // Let the mobile menu finish collapsing first, or the browser cancels the smooth scroll
      const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      if (wasOpen) setTimeout(scroll, 250)
      else scroll()
      window.history.replaceState(null, '', `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-bg/90 backdrop-blur-md border-b border-border-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-max h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-ink-2">
          <span className="w-8 h-8 rounded-lg bg-ink-2 text-bg grid place-items-center font-mono text-sm -rotate-6 group-hover:rotate-6 group-hover:bg-accent transition-all duration-300">
            R
          </span>
          <span>DEV REEM</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={goTo(id)}
              className="tilt-hover px-3 py-1.5 rounded-md text-sm text-text-soft"
            >
              {t(`nav.${id}`)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <a
            href="/#contact"
            onClick={goTo('contact')}
            className="hidden sm:inline-flex tilt-hover items-center px-4 py-2 rounded-full bg-ink-2 text-bg text-sm font-medium"
          >
            {t('nav.contact')}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 -mr-2 text-ink"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-border-soft"
          >
            <div className="container-max py-4 flex flex-col gap-1">
              {[...sectionIds, 'contact'].map((id) => (
                <a
                  key={id}
                  href={`/#${id}`}
                  onClick={goTo(id)}
                  className="px-3 py-3 rounded-lg text-base text-ink hover:bg-bg-soft"
                >
                  {t(`nav.${id}`)}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
