import { motion } from 'framer-motion'

export function SectionHeading({ kicker, title, subtitle, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-2xl mb-10 md:mb-14 ${className}`}
    >
      {kicker && (
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent mb-3 eyebrow">
          <motion.span
            className="w-6 h-0.5 bg-accent rounded-full origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
          {kicker}
        </p>
      )}
      <h2 className="text-3xl md:text-[40px] font-semibold tracking-tight text-ink-2 leading-[1.2]">{title}</h2>
      {subtitle && <p className="mt-4 text-body-lg text-text-soft">{subtitle}</p>}
    </motion.div>
  )
}
