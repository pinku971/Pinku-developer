import { useState } from 'react'
import { Plus, Pencil, Trash2, Star, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { useContent } from '../../contexts/ContentContext'
import { deleteProject } from '../../firebase/firestore'
import ProjectForm from './ProjectForm'
import ConfirmDialog from './ConfirmDialog'
import { EASE_OUT, VIEWPORT_ONCE, buttonHover, buttonTap } from '../../utils/motion'

/** Owner view to list, create, edit, and delete projects. */
export default function AdminProjects() {
  const { projects, reload } = useContent()
  const [editing, setEditing] = useState(null) // undefined=closed, null=new, project=edit
  const [open, setOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  const openNew = () => {
    setEditing(null)
    setOpen(true)
  }
  const openEdit = (p) => {
    setEditing(p)
    setOpen(true)
  }

  const onSaved = () => {
    setOpen(false)
    reload()
  }

  const doDelete = async () => {
    setBusy(true)
    try {
      await deleteProject(confirm.id)
      setConfirm(null)
      reload()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl">Projects</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">{projects.length} projects</p>
        </div>
        <motion.button
          type="button"
          onClick={openNew}
          whileHover={buttonHover}
          whileTap={buttonTap}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> New project
        </motion.button>
      </motion.header>

      {open && (
        <div className="mb-6">
          <ProjectForm project={editing} onClose={() => setOpen(false)} onSaved={onSaved} />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="space-y-3"
      >
        {[...projects]
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
          .map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.34, ease: EASE_OUT }}
              whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
              className="card flex items-center gap-4 p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  {p.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                      <Star className="h-3 w-3 fill-amber-600" /> Featured
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{p.shortDescription}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(p.techTags ?? []).slice(0, 3).map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800"
                    aria-label="Open live demo"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <motion.button
                  type="button"
                  onClick={() => openEdit(p)}
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800"
                  aria-label={`Edit ${p.title}`}
                >
                  <Pencil className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setConfirm(p)}
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                  aria-label={`Delete ${p.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
      </motion.div>

      {confirm && (
        <ConfirmDialog
          title="Delete project?"
          message={`“${confirm.title}” will be permanently deleted.`}
          busy={busy}
          onCancel={() => setConfirm(null)}
          onConfirm={doDelete}
        />
      )}
    </div>
  )
}