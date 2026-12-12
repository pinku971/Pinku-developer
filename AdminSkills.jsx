import { useState } from 'react'
import { Plus, Pencil, Trash2, Loader2, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useContent } from '../../contexts/ContentContext'
import { skillCategories } from '../../data/profileData'
import { skillIconNames, getSkillIcon } from '../../utils/icons'
import { createSkill, updateSkill, deleteSkill } from '../../firebase/firestore'
import ConfirmDialog from './ConfirmDialog'
import { EASE_OUT, VIEWPORT_ONCE, buttonHover, buttonTap } from '../../utils/motion'

const EMPTY = { name: '', category: 'Frontend', level: 'Intermediate', iconName: 'Code2', order: 99 }

/** Owner view to list, create, edit, and delete skills. */
export default function AdminSkills() {
  const { skills, reload } = useContent()
  const [editing, setEditing] = useState(null) // null = closed
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  const startNew = () => {
    setEditing('new')
    setForm(EMPTY)
  }
  const startEdit = (skill) => {
    setEditing(skill.id)
    setForm({
      name: skill.name ?? '',
      category: skill.category ?? 'Frontend',
      level: skill.level ?? 'Intermediate',
      iconName: skill.iconName ?? 'Code2',
      order: skill.order ?? 99,
    })
  }
  const close = () => setEditing(null)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setSaving(true)
    try {
      const payload = {
        name: form.name.trim(),
        category: form.category,
        level: form.level,
        iconName: form.iconName,
        order: Number(form.order) || 99,
      }
      if (editing === 'new') await createSkill(payload)
      else await updateSkill(editing, payload)
      close()
      reload()
    } finally {
      setSaving(false)
    }
  }

  const doDelete = async () => {
    setBusy(true)
    try {
      await deleteSkill(confirm.id)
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
          <h1 className="text-2xl">Skills</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">{skills.length} skills</p>
        </div>
        <motion.button
          type="button"
          onClick={startNew}
          whileHover={buttonHover}
          whileTap={buttonTap}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> New skill
        </motion.button>
      </motion.header>

      {editing && (
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="card mb-6 space-y-4 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg">{editing === 'new' ? 'New skill' : 'Edit skill'}</h2>
            <motion.button
              type="button"
              onClick={close}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="btn-ghost px-2 py-1"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="label">Name</span>
              <input className="input" value={form.name} onChange={set('name')} placeholder="React" />
            </div>
            <div>
              <span className="label">Category</span>
              <select className="input" value={form.category} onChange={set('category')}>
                {skillCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="label">Level</span>
              <select className="input" value={form.level} onChange={set('level')}>
                {['Beginner', 'Intermediate', 'Advanced'].map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="label">Icon</span>
              <select className="input" value={form.iconName} onChange={set('iconName')}>
                {skillIconNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="label">Order</span>
              <input className="input" type="number" value={form.order} onChange={set('order')} min={1} />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <motion.button
              type="submit"
              disabled={saving}
              whileHover={saving ? undefined : buttonHover}
              whileTap={saving ? undefined : buttonTap}
              className="btn-primary"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {saving ? 'Saving...' : 'Save'}
            </motion.button>
            <motion.button
              type="button"
              onClick={close}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="btn-secondary"
            >
              Cancel
            </motion.button>
          </div>
        </motion.form>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="grid gap-3 sm:grid-cols-2"
      >
        {[...skills]
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
          .map((skill) => {
            const Icon = getSkillIcon(skill.iconName)
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.34, ease: EASE_OUT }}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                className="card flex items-center gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold text-slate-900 dark:text-white">{skill.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {skill.category} · {skill.level}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <motion.button
                    type="button"
                    onClick={() => startEdit(skill)}
                    whileHover={buttonHover}
                    whileTap={buttonTap}
                    className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800"
                    aria-label={`Edit ${skill.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setConfirm(skill)}
                    whileHover={buttonHover}
                    whileTap={buttonTap}
                    className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                    aria-label={`Delete ${skill.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
      </motion.div>

      {confirm && (
        <ConfirmDialog
          title="Delete skill?"
          message={`“${confirm.name}” will be permanently deleted.`}
          busy={busy}
          onCancel={() => setConfirm(null)}
          onConfirm={doDelete}
        />
      )}
    </div>
  )
}