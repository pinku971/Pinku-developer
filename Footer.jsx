import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { scrollToId } from '../utils/helpers'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import SocialLinks from './SocialLinks'

const MotionLink = motion.create(Link)

/** Site footer with quick links, socials, and back-to-top. */
export default function Footer() {
  const { profile } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="max-w-sm"
          >
            <Link
              to="/"
              className="text-lg font-extrabold tracking-tight text-slate-900 transition-colors duration-200 hover:text-brand-600 dark:text-white dark:hover:text-brand-400"
            >
              {profile.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.role}. Building thoughtful digital experiences and open to new opportunities.
            </p>
            <div className="mt-5">
              <SocialLinks socials={profile.socials} email={profile.email} />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.38, delay: 0.05, ease: EASE_OUT }}
            >
              <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">Navigate</h4>
              <ul className="space-y-2 text-sm">
                {['about', 'skills', 'projects', 'contact'].map((id) => (
                  <li key={id}>
                    <motion.button
                      type="button"
                      onClick={() => scrollToId(id)}
                      whileHover={{ x: 4, transition: { duration: 0.16, ease: EASE_OUT } }}
                      whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                      className="capitalize text-slate-600 transition-colors duration-200 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                    >
                      {id}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.38, delay: 0.1, ease: EASE_OUT }}
            >
              <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">Elsewhere</h4>
              <ul className="space-y-2 text-sm">
                {profile.socials?.github && (
                  <li>
                    <motion.a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 4, transition: { duration: 0.16, ease: EASE_OUT } }}
                      whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                      className="inline-block text-slate-600 transition-colors duration-200 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                    >
                      GitHub
                    </motion.a>
                  </li>
                )}
                {profile.socials?.linkedin && (
                  <li>
                    <motion.a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 4, transition: { duration: 0.16, ease: EASE_OUT } }}
                      whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                      className="inline-block text-slate-600 transition-colors duration-200 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                    >
                      LinkedIn
                    </motion.a>
                  </li>
                )}
                <li>
                  <MotionLink
                    to="/admin"
                    whileHover={{ x: 4, transition: { duration: 0.16, ease: EASE_OUT } }}
                    whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                    className="inline-block text-slate-600 transition-colors duration-200 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                  >
                    Admin
                  </MotionLink>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.38, delay: 0.15, ease: EASE_OUT }}
            >
              <h4 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">Say hi</h4>
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ x: 4, transition: { duration: 0.16, ease: EASE_OUT } }}
                whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
              >
                {profile.email}
              </motion.a>
              {profile.location && (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">{profile.location}</p>
              )}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.38, delay: 0.12, ease: EASE_OUT }}
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row"
        >
          <p>© {year} {profile.name}. All rights reserved.</p>
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.04, y: -2, transition: { duration: 0.18, ease: EASE_OUT } }}
            whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 font-medium transition-[color,background-color,border-color] duration-200 hover:border-brand-300/70 hover:bg-brand-50/50 hover:text-brand-600 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10 dark:hover:text-brand-400"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}