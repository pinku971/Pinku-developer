import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github, Star } from 'lucide-react'
import { useContent } from '../contexts/ContentContext'
import { useSeo } from '../hooks/useSeo'
import { placeholderImage } from '../utils/helpers'
import { buttonHover, buttonTap, chipHover, EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'
import NotFound from './NotFound'

const MotionLink = motion.create(Link)

/** Project detail page: hero, problem/solution/role/outcome, gallery, links. */
export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, loading } = useContent()
  const project = projects.find((p) => p.id === id)

  useSeo({
    title: project ? `${project.title} — ${project.category}` : 'Project',
    description: project?.shortDescription,
    image: project?.images?.[0],
  })

  if (loading) {
    return (
      <div className="container-page flex min-h-[60vh] items-center justify-center pt-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    )
  }

  if (!project) return <NotFound />

  const images = project.images ?? []
  const hero = images[0] || placeholderImage(project.title)

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Category', value: project.category },
    { label: 'Problem', value: project.problem },
    { label: 'Solution', value: project.solution },
    { label: 'Outcome', value: project.outcome },
  ].filter((f) => f.value)

  return (
    <article className="pt-24">
      <div className="container-page py-10">
        <MotionLink
          to="/projects"
          whileHover={{ x: -3, transition: { duration: 0.16, ease: EASE_OUT } }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to projects
        </MotionLink>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950">
                <Star className="h-3 w-3 fill-amber-950" /> Featured
              </span>
            )}
          </div>
          <h1 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{project.shortDescription}</p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {(project.techTags ?? []).map((tag) => (
              <motion.span key={tag} whileHover={chipHover} className="chip">
                {tag}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={buttonHover}
                whileTap={buttonTap}
                className="btn-primary group"
              >
                <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> Live Demo
              </motion.a>
            )}
            {project.repoUrl && (
              <motion.a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={buttonHover}
                whileTap={buttonTap}
                className="btn-secondary group"
              >
                <Github className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" /> Source Code
              </motion.a>
            )}
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
          className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <img src={hero} alt={`${project.title} screenshot`} className="w-full object-cover" />
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-10">
            {project.fullDescription && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                <h2 className="text-xl">Overview</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.fullDescription}
                </p>
              </motion.section>
            )}

            {images.length > 1 && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                <h2 className="text-xl">Screenshots</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {images.slice(1).map((src, i) => (
                    <motion.img
                      key={i}
                      src={src}
                      alt={`${project.title} screenshot ${i + 2}`}
                      loading="lazy"
                      whileHover={{ scale: 1.02, y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
                      className="w-full rounded-xl border border-slate-200 object-cover shadow-sm dark:border-slate-800"
                    />
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
            className="space-y-6"
          >
            <div className="card border-glow-hover p-6">
              <h3 className="text-base">Project details</h3>
              <dl className="mt-4 space-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-700 dark:text-slate-300">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </article>
  )
}