import React from 'react'
import { motion } from 'framer-motion'
import { getSkillIcon } from '../utils/icons'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

const levelStyles = {
  Beginner: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  Intermediate: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  Advanced: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
}

/** A single skill chip with icon, name, and optional proficiency level. */
export default function SkillCard({ skill, index = 0 }) {
  const Icon = getSkillIcon(skill.iconName)
  const levelStyle = levelStyles[skill.level] ?? levelStyles.Intermediate

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.34, delay: Math.min(index, 10) * 0.04, ease: EASE_OUT }}
      whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.18, ease: EASE_OUT } }}
      whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
      className="card group border-glow-hover flex items-center gap-3 p-4"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:group-hover:bg-brand-500/20">
        {React.createElement(Icon, { className: 'h-5 w-5 transition-transform duration-200' })}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-slate-900 transition-colors duration-200 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
          {skill.name}
        </div>
        {skill.level && (
          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${levelStyle}`}>
            {skill.level}
          </span>
        )}
      </div>
    </motion.div>
  )
}