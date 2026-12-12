import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutGrid, FolderKanban, Sparkles, User, FileText, Inbox, ExternalLink, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { logout } from '../../firebase/auth'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { EASE_OUT, VIEWPORT_ONCE, buttonHover, buttonTap } from '../../utils/motion'

const MotionLink = motion.create(Link)
const MotionNavLink = motion.create(NavLink)

const LINKS = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutGrid },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/profile', label: 'Profile', icon: User },
  { to: '/admin/resume', label: 'Resume', icon: FileText },
  { to: '/admin/inbox', label: 'Inbox', icon: Inbox },
]

/** Dashboard shell: sidebar navigation + logout + outlet for tab pages. */
export default function AdminDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const onLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-8">
      <motion.aside
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="hidden w-60 shrink-0 lg:block"
      >
        <div className="sticky top-8 space-y-6">
          <div>
            <Link to="/" className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Portfolio<span className="text-brand-600">.</span>
            </Link>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">Admin dashboard</p>
          </div>

          <nav className="space-y-1">
            {LINKS.map(({ to, end, label, icon: Icon }) => (
              <MotionNavLink
                key={to}
                to={to}
                end={end}
                whileHover={{ y: -2, transition: { duration: 0.16, ease: EASE_OUT } }}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
                  )
                }
              >
                <Icon className="h-4 w-4" /> {label}
              </MotionNavLink>
            ))}
          </nav>

          <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <MotionLink
              to="/"
              whileHover={buttonHover}
              whileTap={buttonTap}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ExternalLink className="h-4 w-4" /> View site
            </MotionLink>
            <motion.button
              type="button"
              onClick={onLogout}
              whileHover={buttonHover}
              whileTap={buttonTap}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </motion.button>
          </div>

          {user?.email && (
            <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-900">
              <div className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">{user.email}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400">Owner</div>
            </div>
          )}
        </div>
      </motion.aside>

      <main className="min-w-0 flex-1">
        {/* Mobile nav */}
        <div className="mb-6 lg:hidden">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-lg font-extrabold text-slate-900 dark:text-white">
              Portfolio<span className="text-brand-600">.</span>
            </Link>
            <motion.button
              type="button"
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </motion.button>
          </div>
          <div className="mt-4 flex gap-1 overflow-x-auto pb-1">
            {LINKS.map(({ to, end, label }) => (
              <MotionNavLink
                key={to}
                to={to}
                end={end}
                whileHover={{ y: -2, transition: { duration: 0.16, ease: EASE_OUT } }}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium',
                    isActive
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                  )
                }
              >
                {label}
              </MotionNavLink>
            ))}
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  )
}