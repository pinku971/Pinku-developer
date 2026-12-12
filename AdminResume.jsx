import { useRef, useState } from 'react'
import { Upload, FileText, ExternalLink, Loader2, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useContent } from '../../contexts/ContentContext'
import { updateProfile } from '../../firebase/firestore'
import { uploadResume } from '../../firebase/storage'
import { isFirebaseConfigured } from '../../firebase/config'
import { EASE_OUT, VIEWPORT_ONCE, buttonHover, buttonTap } from '../../utils/motion'

/** Owner view to upload / replace the resume PDF and set its URL. */
export default function AdminResume() {
  const { profile, reload } = useContent()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [manualUrl, setManualUrl] = useState(profile.resumeUrl ?? '')
  const fileRef = useRef(null)

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      setError('Please choose a PDF file.')
      return
    }
    setError('')
    setNotice('')
    setBusy(true)
    try {
      const url = await uploadResume(file)
      await updateProfile({ resumeUrl: url })
      setManualUrl(url)
      setNotice('Resume uploaded successfully.')
      reload()
    } catch (err) {
      setError(err?.message || 'Upload failed.')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const saveUrl = async () => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await updateProfile({ resumeUrl: manualUrl.trim() })
      setNotice('Resume URL saved.')
      reload()
    } catch (err) {
      setError(err?.message || 'Failed to save URL.')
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
        className="mb-6"
      >
        <h1 className="text-2xl">Resume</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Upload a PDF to Firebase Storage, or set a direct URL.
        </p>
      </motion.header>

      {!isFirebaseConfigured && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Firebase Storage is not configured. Uploads require Firebase to be set up.</span>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}
      {notice && (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          {notice}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg">Upload PDF</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Files are stored in Firebase Storage under <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">resume/resume.pdf</code>.
          </p>
          <label
            htmlFor="resume-file"
            className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition-colors hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
              <Upload className="h-6 w-6" />
            </span>
            <span className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
              {busy ? 'Uploading...' : 'Click to upload a PDF'}
            </span>
            <span className="mt-1 text-xs text-slate-400">PDF only</span>
            <input
              id="resume-file"
              ref={fileRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={onFile}
              disabled={busy}
            />
          </label>

          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-4 w-full"
            >
              <ExternalLink className="h-4 w-4" /> View current resume
            </a>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-lg">Or use a URL</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Paste a direct link to your resume PDF (e.g. from Google Drive or Dropbox).
          </p>
          <div className="mt-4 space-y-3">
            <input
              className="input"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              placeholder="https://..."
              type="url"
            />
            <motion.button
              type="button"
              onClick={saveUrl}
              disabled={busy}
              whileHover={busy ? undefined : buttonHover}
              whileTap={busy ? undefined : buttonTap}
              className="btn-primary w-full"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              {busy ? 'Saving...' : 'Save URL'}
            </motion.button>
          </div>

          <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
            <div className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
              <FileText className="h-4 w-4" /> Current resume
            </div>
            <p className="mt-2 break-all">
              {profile.resumeUrl || 'No resume set yet.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}