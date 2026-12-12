import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

/** A single quick stat (value + label) used in the About section. */
export default function StatCard({ value, label, index = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.38, delay: index * 0.07, ease: EASE_OUT }}
      whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2, ease: EASE_OUT } }}
      whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
      className={cn('card border-glow-hover px-5 py-6 text-center', className)}
    >
      <div className="text-3xl font-extrabold gradient-text">{value}</div>
      <div className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</div>
    </motion.div>
  )
}
