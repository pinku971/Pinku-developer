import { Github, Linkedin, Instagram, Dribbble, Briefcase, Globe, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion'

const SOCIALS = {
  github: { icon: Github, label: 'GitHub' },
  linkedin: { icon: Linkedin, label: 'LinkedIn' },
  instagram: { icon: Instagram, label: 'Instagram' },
  behance: { icon: Dribbble, label: 'Behance' },
  fiverr: { icon: Briefcase, label: 'Fiverr' },
  upwork: { icon: Briefcase, label: 'Upwork' },
  twitter: { icon: Globe, label: 'X / Twitter' },
  email: { icon: Mail, label: 'Email' },
}

/** Renders configured social links as icon buttons (or text links with labels). */
export default function SocialLinks({ socials = {}, email, withLabels = false, className }) {
  const items = Object.entries(socials)
    .filter(([, url]) => Boolean(url))
    .map(([key, url]) => ({ key, url, ...SOCIALS[key] }))
    .filter((item) => item.icon)

  if (email) items.push({ key: 'email', url: `mailto:${email}`, ...SOCIALS.email })

  if (items.length === 0) return null

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {items.map(({ key, url, icon: Icon, label }, index) => (
        <motion.a
          key={key}
          href={url}
          target={url.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={cn(
            'group inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-600 transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-brand-400 hover:bg-brand-50/40 hover:text-brand-600 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:bg-brand-500/10 dark:hover:text-brand-400',
            withLabels ? 'px-4 py-2 text-sm font-medium' : 'h-10 w-10',
          )}
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.3, delay: index * 0.04, ease: EASE_OUT }}
          whileHover={{ scale: 1.08, y: -3, transition: { duration: 0.18, ease: EASE_OUT } }}
          whileTap={{ scale: 0.92, transition: { duration: 0.1 } }}
        >
          <Icon className="h-5 w-5 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110" />
          {withLabels && <span>{label}</span>}
        </motion.a>
      ))}
    </div>
  )
}