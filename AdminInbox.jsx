import { useEffect, useState } from 'react'
import { Mail, Trash2, CheckCircle2, Circle, Inbox as InboxIcon, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { subscribeToMessages, setMessageRead, deleteMessage } from '../../firebase/firestore'
import { formatDate } from '../../utils/helpers'
import { cn } from '../../utils/cn'
import ConfirmDialog from './ConfirmDialog'
import { EASE_OUT, VIEWPORT_ONCE } from '../../utils/motion'

/** Owner inbox: real-time list of contact messages with read/unread + delete. */
export default function AdminInbox() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all | unread
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    console.log('AdminInbox: Starting messages subscription')
    const unsubscribe = subscribeToMessages(
      (data) => {
        console.log('AdminInbox: Received messages:', data.length)
        setMessages(data)
        setLoading(false)
        setError('')
      },
      (err) => {
        console.error('AdminInbox: Subscription error:', err)
        const errorMsg = err?.message?.includes('permission-denied') || err?.code === 'permission-denied'
          ? 'Permission denied. Please ensure you are logged in as an admin and the Firestore rules are deployed.'
          : err?.message?.includes('not configured')
            ? 'Firestore is not configured. Add your keys to .env.local.'
            : `Failed to load messages: ${err?.message || 'Unknown error'}`
        setError(errorMsg)
        setLoading(false)
      },
    )
    return () => unsubscribe?.()
  }, [])

  const toggleRead = async (msg) => {
    await setMessageRead(msg.id, !msg.read)
  }

  const doDelete = async () => {
    setBusy(true)
    try {
      await deleteMessage(confirm.id)
      setConfirm(null)
    } finally {
      setBusy(false)
    }
  }

  const filtered = filter === 'unread' ? messages.filter((m) => !m.read) : messages
  const unreadCount = messages.filter((m) => !m.read).length

  return (
    <div>
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl">Inbox</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            {messages.length} messages · {unreadCount} unread
          </p>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {['all', 'unread'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors',
                filter === key
                  ? 'bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-brand-300'
                  : 'text-slate-500 dark:text-slate-400',
              )}
            >
              {key}
            </button>
          ))}
        </div>
      </motion.header>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-brand-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
            <InboxIcon className="h-6 w-6" />
          </span>
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
            {filter === 'unread' ? 'No unread messages' : 'No messages yet'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'card p-5 transition-colors',
                !msg.read && 'border-brand-200 bg-brand-50/40 dark:border-brand-500/30 dark:bg-brand-500/5',
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                    msg.read
                      ? 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                      : 'bg-brand-100 text-brand-600 dark:bg-brand-500/20 dark:text-brand-300',
                  )}
                >
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white">{msg.name}</span>
                      <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">{msg.email}</span>
                    </div>
                    <span className="text-xs text-slate-400">{formatDate(msg.createdAt)}</span>
                  </div>
                  {msg.subject && (
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{msg.subject}</p>
                  )}
                  <p className="mt-2 whitespace-pre-line text-sm text-slate-600 dark:text-slate-400">{msg.message}</p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(msg)}
                      className="btn-ghost px-2 py-1 text-xs"
                    >
                      {msg.read ? <Circle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                      Mark as {msg.read ? 'unread' : 'read'}
                    </button>
                    <a href={`mailto:${msg.email}`} className="btn-ghost px-2 py-1 text-xs">
                      Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirm(msg)}
                      className="ml-auto rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                      aria-label="Delete message"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirm && (
        <ConfirmDialog
          title="Delete message?"
          message={`Message from ${confirm.name} will be permanently deleted.`}
          busy={busy}
          onCancel={() => setConfirm(null)}
          onConfirm={doDelete}
        />
      )}
    </div>
  )
}