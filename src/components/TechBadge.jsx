import { motion } from 'framer-motion'

export function TechBadge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-bg-tint border border-border-soft text-ink',
    alt: 'bg-accent-soft text-accent',
    neutral: 'bg-bg-soft text-text-soft'
  }

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${variants[variant]}`}
    >
      {children}
    </motion.span>
  )
}
