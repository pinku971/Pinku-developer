import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Loader2, X } from 'lucide-react'
import { createProject, updateProject } from '../../firebase/firestore'
import { parseList } from '../../utils/helpers'

const EMPTY = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  techTags: '',
  category: 'Web App',
  liveUrl: '',
  repoUrl: '',
  images: '',
  featured: false,
  order: 99,
  problem: '',
  solution: '',
  role: '',
  outcome: '',
}

/** Create/edit form for a single project. Used inside a modal from the list. */
export default function ProjectForm({ project, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const isEdit = Boolean(project?.id)

  useEffect(() => {
    if (project) {
      // Sync form with external project data when editing
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(() => ({
        title: project.title ?? '',
        shortDescription: project.shortDescription ?? '',
        fullDescription: project.fullDescription ?? '',
        techTags: (project.techTags ?? []).join(', '),
        category: project.category ?? 'Web App',
        liveUrl: project.liveUrl ?? '',
        repoUrl: project.repoUrl ?? '',
        images: (project.images ?? []).join('\n'),
        featured: Boolean(project.featured),
        order: project.order ?? 99,
        problem: project.problem ?? '',
        solution: project.solution ?? '',
        role: project.role ?? '',
        outcome: project.outcome ?? '',
      }))
    } else {
      setForm(EMPTY)
    }
  }, [project])

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.title.trim() || !form.shortDescription.trim()) {
      setError('Title and short description are required.')
      return
    }
    setSaving(true)
    try {
      const payload = {
        title: form.title.trim(),
        shortDescription: form.shortDescription.trim(),
        fullDescription: form.fullDescription.trim(),
        techTags: parseList(form.techTags),
        category: form.category.trim() || 'Web App',
        liveUrl: form.liveUrl.trim(),
        repoUrl: form.repoUrl.trim(),
        images: parseList(form.images),
        featured: form.featured,
        order: Number(form.order) || 99,
        problem: form.problem.trim(),
        solution: form.solution.trim(),
        role: form.role.trim(),
        outcome: form.outcome.trim(),
      }
      if (isEdit) {
        await updateProject(project.id, payload)
      } else {
        await createProject(payload)
      }
      onSaved?.()
    } catch (err) {
      setError(err?.message || 'Failed to save project.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg">{isEdit ? 'Edit project' : 'New project'}</h2>
        <button type="button" onClick={onClose} className="btn-ghost px-2 py-1" aria-label="Close form">
          <X className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title">
            <input className="input" value={form.title} onChange={set('title')} placeholder="Project title" />
          </Field>
          <Field label="Category">
            <input className="input" value={form.category} onChange={set('category')} placeholder="Web App" />
          </Field>
        </div>

        <Field label="Short description">
          <textarea
            className="input resize-none"
            rows={2}
            value={form.shortDescription}
            onChange={set('shortDescription')}
            placeholder="One or two sentences for the card."
          />
        </Field>

        <Field label="Full description">
          <textarea
            className="input resize-none"
            rows={4}
            value={form.fullDescription}
            onChange={set('fullDescription')}
            placeholder="Longer write-up shown on the detail page."
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Tech tags (comma separated)">
            <input className="input" value={form.techTags} onChange={set('techTags')} placeholder="React, Tailwind" />
          </Field>
          <Field label="Order (lower = first)">
            <input className="input" type="number" value={form.order} onChange={set('order')} min={1} />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Live URL">
            <input className="input" value={form.liveUrl} onChange={set('liveUrl')} placeholder="https://..." />
          </Field>
          <Field label="Repo URL">
            <input className="input" value={form.repoUrl} onChange={set('repoUrl')} placeholder="https://github.com/..." />
          </Field>
        </div>

        <Field label="Images (one URL per line)">
          <textarea
            className="input resize-none font-mono text-xs"
            rows={3}
            value={form.images}
            onChange={set('images')}
            placeholder="https://.../screenshot-1.png"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Problem">
            <input className="input" value={form.problem} onChange={set('problem')} />
          </Field>
          <Field label="Solution">
            <input className="input" value={form.solution} onChange={set('solution')} />
          </Field>
          <Field label="Role">
            <input className="input" value={form.role} onChange={set('role')} />
          </Field>
          <Field label="Outcome">
            <input className="input" value={form.outcome} onChange={set('outcome')} />
          </Field>
        </div>

        <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={set('featured')}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Featured project (shown first)
          </span>
        </label>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Create project'}
          </button>
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
    </div>
  )
}