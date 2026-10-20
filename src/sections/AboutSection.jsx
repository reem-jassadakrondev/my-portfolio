import { motion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage'
import { SectionHeading } from '../components/SectionHeading'

const NOTE_TILT = [-2, 1.5, 1, -1.5]
const NOTE_COLOR = [
  'bg-[#FFF1B8] text-[#3B3420]',
  'bg-[#FDE2D6] text-[#4A2A1E]',
  'bg-[#DFF0DF] text-[#1F3A24]',
  'bg-[#E3E8F7] text-[#22294A]',
]

export function AboutSection() {
  const { t } = useLanguage()
  const timeline = t('about.timeline')
  const tech = t('about.tech')
  const facts = t('about.facts')

  return (
    <section id="about" className="py-section-y-sm md:py-section-y-md bg-bg-soft border-y border-border-soft">
      <div className="container-max grid md:grid-cols-2 gap-12 md:gap-16">
        <div>
          <SectionHeading kicker={t('about.kicker')} title={t('about.title')} className="!mb-6" />
          <p className="text-body-lg text-text-soft mb-4">{t('about.p1')}</p>
          <p className="text-body-lg text-text-soft mb-10">{t('about.p2')}</p>

          {/* sticky-note highlights */}
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted mb-4 eyebrow">{t('about.factLabel')}</p>
          <div className="grid grid-cols-2 gap-4 max-w-md">
            {facts.map((f, i) => (
              <motion.div
                key={f.value}
                initial={{ opacity: 0, y: 12, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: NOTE_TILT[i % NOTE_TILT.length] }}
                whileHover={{ rotate: 0, scale: 1.04, zIndex: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`relative rounded-md p-4 shadow-paper ${NOTE_COLOR[i % NOTE_COLOR.length]}`}
              >
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-accent/25 rotate-2 rounded-sm" />
                <p className="text-xl font-bold leading-tight mb-1">{f.value}</p>
                <p className="text-sm leading-snug opacity-80">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="md:pt-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted mb-5 eyebrow">{t('about.timelineTitle')}</h3>
          <ul className="space-y-0 mb-12">
            {timeline.map((item, i) => (
              <motion.li
                key={item.role}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="grid grid-cols-[96px_1fr] gap-4 py-4 border-b border-border"
              >
                <span className="font-mono text-xs text-text-muted pt-1">{item.period}</span>
                <span>
                  <span className="block font-medium text-ink-2">{item.role}</span>
                  <span className="block text-sm text-text-soft">{item.org}</span>
                </span>
              </motion.li>
            ))}
          </ul>

          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted mb-4 eyebrow">{t('about.techTitle')}</h3>
          <div className="flex flex-wrap gap-2">
            {tech.map((name) => (
              <span
                key={name}
                className="tilt-hover px-3 py-1.5 rounded-full bg-bg-tint border border-border-soft text-sm text-ink cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
