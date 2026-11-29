import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

// Always-visible LINE button: most leads arrive on phones from Facebook groups.
export function LineFloat() {
  const { t } = useLanguage()
  const lineUrl = t('contact.lineUrl')
  if (!lineUrl) return null

  return (
    <motion.a
      href={lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('contact.lineFloat')}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      whileHover={{ y: -3, rotate: -3 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 left-5 md:bottom-8 md:left-8 z-40 inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:pl-4 sm:pr-5 rounded-full bg-line-green text-white font-medium shadow-pop"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm">{t('contact.lineFloat')}</span>
    </motion.a>
  )
}
