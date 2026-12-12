import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { submitMessage } from '../firebase/firestore'
import { isFirebaseConfigured } from '../firebase/config'
import { buttonHover, buttonTap, EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

/**
 * Contact form with client-side validation (React Hook Form) and a hidden
 * honeypot field for basic spam protection. Submissions are written to the
 * Firestore `messages` collection.
 */
export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()
  const [status, setStatus] = useState('idle') // idle | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const onSubmit = async (data) => {
    setStatus('idle')
    setErrorMsg('')
    console.log('Submitting contact form:', { name: data.name, email: data.email, subject: data.subject })
    try {
      // If the honeypot field is filled, silently succeed (bot detected).
      if (data.website) {
        console.log('Honeypot triggered - bot detected')
        setStatus('success')
        reset()
        return
      }
      const messageId = await submitMessage({
        name: data.name.trim(),
        email: data.email.trim(),
        subject: data.subject?.trim() || 'New inquiry',
        message: data.message.trim(),
      })
      console.log('Message saved successfully with ID:', messageId)
      setStatus('success')
      reset()
    } catch (err) {
      console.error('Contact form submission error:', err)
      setStatus('error')
      setErrorMsg(
        err?.message?.includes('not configured')
          ? 'The contact form is not connected yet. Please email me directly.'
          : err?.message?.includes('permission-denied') || err?.code === 'permission-denied'
            ? 'Unable to send message due to a configuration issue. Please try again later or email directly.'
            : err?.message?.includes('unavailable') || err?.code === 'unavailable'
              ? 'Service temporarily unavailable. Please try again in a moment.'
              : `Failed to send message: ${err?.message || 'Unknown error'}`,
      )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.42, ease: EASE_OUT }}
      className="card border-glow-hover p-6 sm:p-8"
    >
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="flex flex-col items-center py-10 text-center"
          >
            <motion.span
              initial={{ scale: 0.5, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
            >
              <CheckCircle2 className="h-7 w-7" />
            </motion.span>
            <h3 className="text-xl">Message sent!</h3>
            <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
              Thanks for reaching out — I&apos;ll get back to you as soon as I can.
            </p>
            <motion.button
              type="button"
              onClick={() => setStatus('idle')}
              whileHover={buttonHover}
              whileTap={buttonTap}
              className="btn-secondary mt-6"
            >
              Send another message
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -6, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Honeypot: visually hidden, must stay empty */}
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.34, delay: 0.04, ease: EASE_OUT }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="name" className="label">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="input"
                  placeholder="Jane Doe"
                  aria-invalid={Boolean(errors.name)}
                  {...register('name', { required: 'Please enter your name.' })}
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="label">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  placeholder="jane@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register('email', {
                    required: 'Please enter your email.',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
                  })}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.34, delay: 0.09, ease: EASE_OUT }}
            >
              <label htmlFor="subject" className="label">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                className="input"
                placeholder="Internship opportunity"
                {...register('subject')}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.34, delay: 0.14, ease: EASE_OUT }}
            >
              <label htmlFor="message" className="label">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="input resize-none"
                placeholder="Tell me a little about what you have in mind..."
                aria-invalid={Boolean(errors.message)}
                {...register('message', {
                  required: 'Please enter a message.',
                  minLength: { value: 10, message: 'Message should be at least 10 characters.' },
                })}
              />
              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-xs text-red-600 dark:text-red-400"
                >
                  {errors.message.message}
                </motion.p>
              )}
            </motion.div>

            {!isFirebaseConfigured && (
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Note: the contact form is in demo mode. Connect Firebase to receive messages.
              </p>
            )}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={isSubmitting ? undefined : buttonHover}
              whileTap={isSubmitting ? undefined : buttonTap}
              className="btn-primary group w-full"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
              {isSubmitting ? 'Sending...' : 'Send message'}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}