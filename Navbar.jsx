import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useContent } from '../contexts/ContentContext'
import { scrollToId } from '../utils/helpers'
import { cn } from '../utils/cn'
import { buttonHover, buttonTap, EASE_OUT } from '../utils/motion'
import ThemeToggle from './ThemeToggle'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = NAV_ITEMS.map((n) => n.id)

/** Sticky top navigation with smooth scrolling, active highlighting, and a mobile menu. */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredId, setHoveredId] = useState(null)
  const activeId = useScrollSpy(SECTION_IDS)
  const location = useLocation()
  const { profile } = useContent()
  const onHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false)
  }, [location.pathname])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    if (!onHome) {
      // Navigate home first, then scroll after the route renders.
      window.location.assign(`/#${id}`)
      return
    }
    scrollToId(id)
  }

  const initials = (profile.name ?? 'Portfolio')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85'
          : 'bg-transparent',
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <Link
          to="/"
          className="group flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 transition-opacity duration-200 hover:opacity-90 dark:text-white"
          aria-label={`${profile.name} — home`}
        >
          <motion.span
            whileHover={{ scale: 1.06, rotate: 3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 text-sm text-white shadow-sm transition-shadow duration-300 group-hover:shadow-md group-hover:shadow-brand-500/30"
          >
            {initials}
          </motion.span>
          <span className="hidden transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 sm:inline">
            {profile.name}
          </span>
        </Link>

        <div
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHoveredId(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = onHome && activeId === item.id
            const isHighlighted = hoveredId ? hoveredId === item.id : isActive
            return (
              <motion.a
                key={item.id}
                href={`/#${item.id}`}
                onClick={go(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400',
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-brand-50/90 dark:bg-brand-500/10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-brand-500"
                  />
                )}
              </motion.a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          <motion.a
            href="/#contact"
            onClick={go('contact')}
            className="btn-primary hidden md:inline-flex"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Hire Me
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors duration-200 hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-400 md:hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex items-center justify-center"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={go(item.id)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2, delay: idx * 0.04, ease: EASE_OUT }}
                  className={cn(
                    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                    onHome && activeId === item.id
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
                  )}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="/#contact"
                onClick={go('contact')}
                className="btn-primary mt-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.2, ease: EASE_OUT }}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Hire Me
              </motion.a>
              <motion.div
                className="mt-2 flex items-center justify-between rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-900"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.24, ease: EASE_OUT }}
              >
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Theme</span>
                <ThemeToggle className="border-none bg-transparent" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}