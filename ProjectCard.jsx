import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { placeholderImage } from '../utils/helpers'
import { buttonHover, buttonTap, chipHover, EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

/**
 * Project card shown in the grid. The main card content links to the detail page.
 * Live / Source buttons stop propagation and open in new tab.
 */
export default function ProjectCard({ project, index = 0 }) {
  const [imgError, setImgError] = useState(false)
  const images = project.images ?? []
  const cover = images[0] || ''
  const src = cover && !imgError ? cover : placeholderImage(project.title)

  const handleExternalLink = (e, url) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.38, delay: Math.min(index, 6) * 0.05, ease: EASE_OUT }}
      whileHover={{ y: -6, transition: { duration: 0.22, ease: EASE_OUT } }}
      className="card group border-glow-hover flex h-full flex-col overflow-hidden"
    >
      <Link
        to={`/projects/${project.id}`}
        className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
        aria-label={`View ${project.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={src}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {project.featured && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950 shadow-sm">
              <Star className="h-3 w-3 fill-amber-950" /> Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
            {project.category}
          </span>
          <h3 className="text-lg font-bold text-slate-900 transition-colors duration-200 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {(project.techTags ?? []).slice(0, 4).map((tag) => (
              <motion.span
                key={tag}
                whileHover={chipHover}
                className="chip hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
              >
                {tag}
              </motion.span>
            ))}
            {(project.techTags ?? []).length > 4 && (
              <span className="chip">+{(project.techTags ?? []).length - 4}</span>
            )}
          </div>
        </div>
      </Link>

      {(project.liveUrl || project.repoUrl) && (
        <div className="flex items-center gap-2 border-t border-slate-100 px-5 pb-5 pt-4 dark:border-slate-800">
          {project.liveUrl && (
            <motion.button
              type="button"
              onClick={(e) => handleExternalLink(e, project.liveUrl)}
              whileHover={buttonHover}
              whileTap={buttonTap}
              className="btn-secondary group/btn flex-1"
            >
              <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              Live
            </motion.button>
          )}
          {project.repoUrl && (
            <motion.button
              type="button"
              onClick={(e) => handleExternalLink(e, project.repoUrl)}
              whileHover={buttonHover}
              whileTap={buttonTap}
              className="btn-secondary group/btn flex-1"
            >
              <Github className="h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110 group-hover/btn:-rotate-6" />
              Code
            </motion.button>
          )}
        </div>
      )}
    </motion.article>
  )
}