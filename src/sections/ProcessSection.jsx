import { motion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage'
import { SectionHeading } from '../components/SectionHeading'

export function ProcessSection() {
  const { t } = useLanguage()
  const steps = t('process.steps')

  return (
    <section id="process" className="py-section-y-sm md:py-section-y-md">
      <div className="container-max">
        <SectionHeading kicker={t('process.kicker')} title={t('process.title')} />

        <ol className="relative grid md:grid-cols-4 gap-8 md:gap-6">
          {/* hand-drawn connector behind the step numbers (desktop only) */}
          <svg
            aria-hidden
            className="hidden md:block absolute top-6 left-[12%] right-[12%] h-4 w-[76%] text-border"
            viewBox="0 0 400 16"
            preserveAspectRatio="none"
          >
            <path d="M0 8 Q 50 0, 100 8 T 200 8 T 300 8 T 400 8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
          </svg>

          {steps.map((step, i) => (
            <motion.li
              key={step.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <span
                className={`relative z-10 mb-5 w-12 h-12 rounded-2xl grid place-items-center font-mono text-sm font-medium shadow-paper transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${
                  i === 0 ? 'bg-accent text-bg' : 'bg-bg-tint text-ink-2 border border-border-soft'
                } ${i % 2 ? 'rotate-3' : '-rotate-3'}`}
              >
                0{i + 1}
              </span>
              <h3 className="text-lg font-semibold text-ink-2 mb-2">{step.name}</h3>
              <p className="text-sm text-text-soft leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
