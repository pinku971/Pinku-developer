import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

/**
 * Shared section heading with an eyebrow label, title, and optional subtitle.
 * Animates gently into view.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className }) {
  const alignClass = align === 'left' ? 'text-left mx-0' : 'text-center mx-auto'
  const justify = align === 'left' ? 'justify-start' : 'justify-center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.4, ease: EASE_OUT }}
      className={cn('mb-12 max-w-2xl', alignClass, className)}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className={cn(
            'mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:bg-brand-500/10 dark:text-brand-300',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {eyebrow}
        </motion.span>
      )}
      <h2 className="text-balance text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className={cn('mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400', justify)}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
