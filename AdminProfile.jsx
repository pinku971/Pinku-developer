import { useEffect, useState } from 'react'
import { Save, Loader2, Plus, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useContent } from '../../contexts/ContentContext'
import { updateProfile } from '../../firebase/firestore'
import { EASE_OUT, VIEWPORT_ONCE, buttonHover, buttonTap } from '../../utils/motion'

/** Owner editor for profile info: name, role, bio, photo, socials, stats, availability. */
export default function AdminProfile() {
  const { profile, reload } = useContent()
  const [form, setForm] = useState(profile)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Sync form with external profile changes (e.g., after reload)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(() => profile)
  }, [profile])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const setSocial = (key) => (e) =>
    setForm((f) => ({ ...f, socials: { ...(f.socials ?? {}), [key]: e.target.value } }))

  const updateStat = (index, key) => (e) =>
    setForm((f) => {
      const stats = [...(f.stats ?? [])]
      stats[index] = { ...stats[index], [key]: e.target.value }
      return { ...f, stats }
    })

  const addStat = () =>
    setForm((f) => ({ ...f, stats: [...(f.stats ?? []), { label: '', value: '' }] }))

  const removeStat = (index) =>
    setForm((f) => ({ ...f, stats: (f.stats ?? []).filter((_, i) => i !== index) }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      // eslint-disable-next-line no-unused-vars
const { id, ...data } = form
      await updateProfile(data)
      reload()
    } catch (err) {
      setError(err?.message || 'Failed to save profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="mb-6"
      >
        <h1 className="text-2xl">Profile</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Update the public-facing content.</p>
      </motion.header>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={submit} className="space-y-6">
        <div className="card space-y-4 p-6">
          <h2 className="text-lg">Basics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="label">Name</span>
              <input className="input" value={form.name ?? ''} onChange={set('name')} />
            </div>
            <div>
              <span className="label">Role / tagline heading</span>
              <input className="input" value={form.role ?? ''} onChange={set('role')} />
            </div>
            <div>
              <span className="label">Email</span>
              <input className="input" type="email" value={form.email ?? ''} onChange={set('email')} />
            </div>
            <div>
              <span className="label">Location</span>
              <input className="input" value={form.location ?? ''} onChange={set('location')} />
            </div>
          </div>
          <div>
            <span className="label">Photo URL</span>
            <input className="input" value={form.photoUrl ?? ''} onChange={set('photoUrl')} placeholder="https://..." />
          </div>
          <div>
            <span className="label">Value statement (tagline)</span>
            <textarea className="input resize-none" rows={2} value={form.tagline ?? ''} onChange={set('tagline')} />
          </div>
          <div>
            <span className="label">Bio</span>
            <textarea className="input resize-none" rows={6} value={form.bio ?? ''} onChange={set('bio')} />
          </div>
          <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <input
              type="checkbox"
              checked={Boolean(form.availability)}
              onChange={(e) => setForm((f) => ({ ...f, availability: e.target.checked }))}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Available for work (shows the availability badge)
            </span>
          </label>
        </div>

        <div className="card space-y-4 p-6">
          <h2 className="text-lg">Social links</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.keys(form.socials ?? {}).map((key) => (
              <div key={key}>
                <span className="label capitalize">{key}</span>
                <input className="input" value={form.socials?.[key] ?? ''} onChange={setSocial(key)} />
              </div>
            ))}
          </div>
        </div>

        <div className="card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">Stats</h2>
            <button type="button" onClick={addStat} className="btn-secondary px-3 py-1.5 text-xs">
              <Plus className="h-4 w-4" /> Add stat
            </button>
          </div>
          <div className="space-y-3">
            {(form.stats ?? []).map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <input
                  className="input"
                  placeholder="Value (e.g. 24+)"
                  value={stat.value}
                  onChange={updateStat(i, 'value')}
                />
                <input
                  className="input"
                  placeholder="Label (e.g. Projects shipped)"
                  value={stat.label}
                  onChange={updateStat(i, 'label')}
                />
                <button
                  type="button"
                  onClick={() => removeStat(i)}
                  className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                  aria-label="Remove stat"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            type="submit"
            disabled={saving}
            whileHover={saving ? undefined : buttonHover}
            whileTap={saving ? undefined : buttonTap}
            className="btn-primary"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : 'Save profile'}
          </motion.button>
        </div>
      </form>
    </div>
  )
}