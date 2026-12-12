import { motion } from 'framer-motion'
import { Mail, MapPin, Clock } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import SocialLinks from '../components/SocialLinks'

/** Contact section: form on the right, direct info + socials on the left. */
export default function Contact() {
  const { profile } = useContent()

  return (
    <section id="contact" className="section bg-slate-100/60 dark:bg-slate-900/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          subtitle="Have an internship, freelance gig, or project in mind? I'd love to hear about it."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="space-y-6"
          >
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.22, ease: EASE_OUT } }}
              className="card border-glow-hover p-6"
            >
              <h3 className="text-lg">Get in touch</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                The fastest way to reach me is through this form or email. I usually reply within a day or two.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <motion.a
                  href={`mailto:${profile.email}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.34, delay: 0.06, ease: EASE_OUT }}
                  whileHover={{ x: 4, transition: { duration: 0.18, ease: EASE_OUT } }}
                  whileTap={{ scale: 0.99 }}
                  className="group border-glow-hover flex items-center gap-3 rounded-lg border border-transparent bg-slate-50 p-3 transition-colors duration-200 hover:bg-brand-50/70 dark:bg-slate-800/60 dark:hover:bg-brand-500/10"
                >
                  <Mail className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6" />
                  <div>
                    <div className="text-xs uppercase tracking-wide text-slate-400">Email</div>
                    <div className="font-medium text-slate-700 transition-colors group-hover:text-brand-600 dark:text-slate-200 dark:group-hover:text-brand-400">
                      {profile.email}
                    </div>
                  </div>
                </motion.a>

                {profile.location && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.34, delay: 0.12, ease: EASE_OUT }}
                    whileHover={{ x: 4, transition: { duration: 0.18, ease: EASE_OUT } }}
                    className="group border-glow-hover flex items-center gap-3 rounded-lg border border-transparent bg-slate-50 p-3 transition-colors duration-200 hover:bg-brand-50/40 dark:bg-slate-800/60 dark:hover:bg-brand-500/10"
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                    <div>
                      <div className="text-xs uppercase tracking-wide text-slate-400">Location</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">{profile.location}</div>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.34, delay: 0.18, ease: EASE_OUT }}
                  whileHover={{ x: 4, transition: { duration: 0.18, ease: EASE_OUT } }}
                  className="group border-glow-hover flex items-center gap-3 rounded-lg border border-transparent bg-slate-50 p-3 transition-colors duration-200 hover:bg-brand-50/40 dark:bg-slate-800/60 dark:hover:bg-brand-500/10"
                >
                  <Clock className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:scale-110" />
                  <div>
                    <div className="text-xs uppercase tracking-wide text-slate-400">Response time</div>
                    <div className="font-medium text-slate-700 dark:text-slate-200">Usually within 1–2 days</div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">Find me elsewhere</h4>
                <SocialLinks socials={profile.socials} email={profile.email} />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}