import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ArrowDown, Download, Sparkles, Code2, Palette } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { scrollToId } from '../utils/helpers'
import { buttonHover, buttonTap, EASE_OUT } from '../utils/motion'
import AvailabilityBadge from '../components/AvailabilityBadge'

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay: i * 0.07, ease: EASE_OUT },
  }),
}

/** Hero section: name, role, tagline, CTAs, and availability badge. */
export default function Hero() {
  const { profile } = useContent()
  const resumeHref = profile.resumeUrl || '#contact'
  const reducedMotion = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 dark:opacity-30" />
      <motion.div
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"
      />
      <motion.div
        animate={reducedMotion ? undefined : { scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute -left-24 top-40 -z-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
      />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div variants={heroItem} initial="hidden" animate="show" custom={0}>
            <AvailabilityBadge available={profile.availability} />
          </motion.div>

          <motion.h1
            variants={heroItem}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-balance text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="gradient-text">{profile.name.split(' ')[0]}</span>
            <span className="mt-1 block text-2xl font-bold text-slate-500 dark:text-slate-400 sm:text-3xl">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            variants={heroItem}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={heroItem}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={() => scrollToId('projects')}
              className="btn-primary group glow-hover"
              whileHover={buttonHover}
              whileTap={buttonTap}
              aria-label="View projects"
            >
              <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
              View Projects
            </motion.button>
            <motion.a
              href={resumeHref}
              download={!profile.resumeUrl ? undefined : true}
              className="btn-secondary group"
              whileHover={buttonHover}
              whileTap={buttonTap}
              aria-label="Download resume"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div
            variants={heroItem}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400"
          >
            <motion.span
              whileHover={{ y: -1, transition: { duration: 0.15 } }}
              className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <Code2 className="h-4 w-4 text-brand-500 transition-transform duration-200 group-hover:scale-110" /> Clean, accessible code
            </motion.span>
            <motion.span
              whileHover={{ y: -1, transition: { duration: 0.15 } }}
              className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <Palette className="h-4 w-4 text-brand-500 transition-transform duration-200 group-hover:scale-110" /> Thoughtful design
            </motion.span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: EASE_OUT }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ y: -8, scale: 1.015, transition: { duration: 0.24, ease: EASE_OUT } }}
            className="group relative"
          >
            <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/25 to-sky-400/25 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl transition-[border-color,box-shadow] duration-300 group-hover:border-brand-400/70 group-hover:shadow-glow dark:border-slate-800 dark:bg-slate-900 dark:group-hover:border-brand-500/60">
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="eager"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-slate-400 transition-colors duration-200 hover:bg-brand-50/70 hover:text-brand-600 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 lg:inline-flex"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.35, ease: EASE_OUT }}
        whileHover={{ scale: 1.12, transition: { duration: 0.18 } }}
        whileTap={{ scale: 0.92, transition: { duration: 0.1 } }}
      >
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.button>
    </section>
  )
}