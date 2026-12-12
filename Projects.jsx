import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { uniqueTags } from '../utils/helpers'
import { cn } from '../utils/cn'
import { buttonHover, buttonTap, EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'

const MotionLink = motion.create(Link)

/**
 * Projects section with category/tech filtering. Featured projects sort first.
 * On the home page it shows a preview with a link to the full grid; pass
 * `full` to render every project without the "view all" link.
 */
export default function Projects({ full = false, limit }) {
  const { projects } = useContent()
  const [activeTag, setActiveTag] = useState('All')

  const tags = useMemo(() => ['All', ...uniqueTags(projects)], [projects])

  const filtered = useMemo(() => {
    let list = [...projects]
    if (activeTag !== 'All') {
      list = list.filter(
        (p) => (p.techTags ?? []).includes(activeTag) || p.category === activeTag,
      )
    }
    // Featured first, then by order.
    list.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return (a.order ?? 99) - (b.order ?? 99)
    })
    if (limit) list = list.slice(0, limit)
    return list
  }, [projects, activeTag, limit])

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of recent work spanning web apps, websites, and design systems."
        />

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.36, ease: EASE_OUT }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
              const isActive = activeTag === tag
              return (
                <motion.button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  whileHover={{ scale: 1.04, y: -1, transition: { duration: 0.16, ease: EASE_OUT } }}
                  whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-white'
                      : 'border border-slate-300 bg-white text-slate-600 hover:border-brand-400 hover:bg-brand-50/60 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-brand-600 shadow-sm shadow-brand-600/30"
                    />
                  )}
                  <span className="relative z-10">{tag}</span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="py-16 text-center text-slate-500 dark:text-slate-400"
            >
              No projects match this filter yet.
            </motion.p>
          ) : (
            <motion.div
              key={activeTag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!full && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.38, delay: 0.1, ease: EASE_OUT }}
            className="mt-12 text-center"
          >
            <MotionLink
              to="/projects"
              className="btn-secondary group"
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              View all projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MotionLink>
          </motion.div>
        )}
      </div>
    </section>
  )
}