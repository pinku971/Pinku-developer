import { Link } from 'react-router-dom'
import { FolderKanban, Sparkles, FileText, Inbox, User, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { useContent } from '../../contexts/ContentContext'
import { isFirebaseConfigured } from '../../firebase/config'
import { EASE_OUT, VIEWPORT_ONCE } from '../../utils/motion'

const MotionLink = motion.create(Link)

const CARDS = [
  { to: '/admin/projects', label: 'Projects', desc: 'Add, edit, reorder, and feature projects.', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', desc: 'Manage skills and proficiency levels.', icon: Sparkles },
  { to: '/admin/profile', label: 'Profile', desc: 'Update bio, photo, socials, and availability.', icon: User },
  { to: '/admin/resume', label: 'Resume', desc: 'Upload or replace your resume PDF.', icon: FileText },
  { to: '/admin/inbox', label: 'Inbox', desc: 'Read contact messages from visitors.', icon: Inbox },
]

/** Dashboard landing / overview with quick links and status. */
export default function AdminOverview() {
  const { user } = useAuth()
  const { projects, skills } = useContent()

  return (
    <div>
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="mb-8"
      >
        <h1 className="text-2xl">Welcome back{user?.email ? `,` : ''}</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          {user?.email ?? 'Manage your portfolio content from here.'}
        </p>
      </motion.header>

      {!isFirebaseConfigured && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
          <strong>Demo mode:</strong> Firebase is not configured, so changes are shown locally and not saved.
          Add your Firebase keys to <code className="rounded bg-amber-100 px-1 dark:bg-amber-500/20">.env.local</code> to enable live editing.
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
        className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        <StatMini label="Projects" value={projects.length} />
        <StatMini label="Skills" value={skills.length} />
        <StatMini label="Featured" value={projects.filter((p) => p.featured).length} />
        <StatMini label="Mode" value={isFirebaseConfigured ? 'Live' : 'Demo'} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {CARDS.map(({ to, label, desc, icon: Icon }) => (
          <MotionLink
            key={to}
            to={to}
            whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
            whileTap={{ scale: 0.98 }}
            className="card group flex items-start gap-4 p-5 hover:border-brand-300 hover:shadow-md dark:hover:border-brand-500"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{label}</h3>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            </div>
          </MotionLink>
        ))}
      </motion.div>
    </div>
  )
}

function StatMini({ label, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2, ease: EASE_OUT } }}
      className="card p-4 text-center"
    >
      <div className="text-2xl font-extrabold gradient-text">{value}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
    </motion.div>
  )
}