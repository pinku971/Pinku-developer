import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

/**
 * Availability pill, e.g. "Open to internships and freelance work".
 * `available=false` renders a neutral "Not available" style.
 */
export default function AvailabilityBadge({ available = true, className }) {
  const label = available ? 'Open to internships & freelance work' : 'Currently booked'

  return (
    <motion.span
      whileHover={{ scale: 1.02, y: -1 }}
      transition={{ duration: 0.18 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm transition-shadow duration-200 hover:shadow',
        available
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
          : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        {available && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={cn(
            'relative inline-flex h-2 w-2 rounded-full',
            available ? 'bg-emerald-500' : 'bg-slate-400',
          )}
        />
      </span>
      {label}
    </motion.span>
  )
}
