import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home as HomeIcon } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { buttonHover, buttonTap, EASE_OUT } from '../utils/motion'

const MotionLink = motion.create(Link)

/** Custom 404 page for unknown routes. */
export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'The page you are looking for does not exist.' })

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
      className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center"
    >
      <p className="text-6xl font-extrabold gradient-text">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <MotionLink
        to="/"
        whileHover={buttonHover}
        whileTap={buttonTap}
        className="btn-primary mt-8"
      >
        <HomeIcon className="h-4 w-4" /> Back to home
      </MotionLink>
    </motion.div>
  )
}