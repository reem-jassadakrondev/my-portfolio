import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export function NotFound() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-bg-soft flex items-center justify-center px-4 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none mask-radial"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative text-center max-w-md"
      >
        <p className="caption-mono mb-6">Error · 404</p>
        <h1 className="text-5xl md:text-6xl font-semibold text-ink-2 leading-tight tracking-tight mb-6">
          {t('notFound.title')}
        </h1>
        <p className="text-body-lg text-text-soft mb-10">
          {t('notFound.desc')}
        </p>
        <Link
          to="/"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-bg text-sm font-medium tilt-hover"
        >
          {t('notFound.back')}
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </motion.div>
    </div>
  )
}
