import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Heart } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import StatCard from '../components/StatCard'

/** About section: bio, quick facts, and editable stats. */
export default function About() {
  const { profile } = useContent()

  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="About me"
          title="A little about who I am"
          subtitle="Curious by default, builder by habit. Here's the short version."
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            whileHover={{ y: -4, transition: { duration: 0.22, ease: EASE_OUT } }}
            className="card border-glow-hover p-6 sm:p-8"
          >
            <h3 className="text-xl">Hi there 👋</h3>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.bio}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {profile.location && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.35, delay: 0.08, ease: EASE_OUT }}
                  whileHover={{ y: -2, x: 2, transition: { duration: 0.18, ease: EASE_OUT } }}
                  className="group flex items-center gap-3 rounded-lg border border-transparent bg-slate-50 p-3 transition-colors duration-200 hover:border-brand-300/70 hover:bg-brand-50/40 dark:bg-slate-800/60 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10"
                >
                  <MapPin className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6" />
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-slate-400">Location</div>
                    <div className="text-sm font-medium text-slate-700 dark:text-slate-200">{profile.location}</div>
                  </div>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.35, delay: 0.14, ease: EASE_OUT }}
                whileHover={{ y: -2, x: 2, transition: { duration: 0.18, ease: EASE_OUT } }}
                className="group flex items-center gap-3 rounded-lg border border-transparent bg-slate-50 p-3 transition-colors duration-200 hover:border-brand-300/70 hover:bg-brand-50/40 dark:bg-slate-800/60 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10"
              >
                <GraduationCap className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-slate-400">Focus</div>
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    Web & product engineering
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, delay: 0.2, ease: EASE_OUT }}
              className="group mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
            >
              <Heart className="h-4 w-4 text-rose-500 transition-transform duration-200 group-hover:scale-125" />
              When I&apos;m not coding, I&apos;m designing or learning something new.
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {(profile.stats ?? []).map((stat, i) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
