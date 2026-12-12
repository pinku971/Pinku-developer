import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useContent } from '../contexts/ContentContext'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'

/** Skills section: grouped by category with icons and proficiency levels. */
export default function Skills() {
  const { skills } = useContent()

  const grouped = useMemo(() => {
    const map = new Map()
    for (const skill of skills) {
      const cat = skill.category || 'Other'
      if (!map.has(cat)) map.set(cat, [])
      map.get(cat).push(skill)
    }
    // Preserve the canonical category order when present.
    const preferred = ['Frontend', 'Backend', 'Design', 'Tools', 'Soft Skills']
    const orderedKeys = [
      ...preferred.filter((c) => map.has(c)),
      ...[...map.keys()].filter((c) => !preferred.includes(c)),
    ]
    return orderedKeys.map((key) => [key, map.get(key)])
  }, [skills])

  return (
    <section id="skills" className="section bg-slate-100/60 dark:bg-slate-900/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          subtitle="The tools and technologies I reach for to bring ideas to life."
        />

        <div className="space-y-10">
          {grouped.map(([category, items]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.38, ease: EASE_OUT }}
            >
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="mb-4 flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-white"
              >
                <motion.span
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="h-6 w-1.5 origin-top rounded-full bg-brand-500"
                />
                {category}
              </motion.h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((skill, index) => (
                  <SkillCard key={skill.id} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}