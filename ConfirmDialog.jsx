import { AlertTriangle, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

import { EASE_OUT, buttonHover, buttonTap } from '../../utils/motion'

/** Reusable confirmation modal. */
export default function ConfirmDialog({ title, message, busy, onCancel, onConfirm, confirmLabel = 'Delete' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="card w-full max-w-sm p-6"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <motion.button
            type="button"
            onClick={onCancel}
            disabled={busy}
            whileHover={!busy ? buttonHover : undefined}
            whileTap={!busy ? buttonTap : undefined}
            className="btn-secondary"
          >
            Cancel
          </motion.button>
          <motion.button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            whileHover={!busy ? buttonHover : undefined}
            whileTap={!busy ? buttonTap : undefined}
            className="btn bg-red-600 text-white hover:bg-red-500 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {busy ? 'Deleting...' : confirmLabel}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}