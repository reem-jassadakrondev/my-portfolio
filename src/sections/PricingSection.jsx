import { motion } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { SectionHeading } from '../components/SectionHeading'

export function PricingSection() {
  const { t } = useLanguage()
  const tiers = t('pricing.tiers')
  const lineUrl = t('contact.lineUrl')

  return (
    <section id="pricing" className="py-section-y-sm md:py-section-y-md bg-bg-soft border-y border-border-soft">
      <div className="container-max">
        <SectionHeading kicker={t('pricing.kicker')} title={t('pricing.title')} subtitle={t('pricing.subtitle')} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col rounded-2xl bg-bg-tint p-6 shadow-paper border ${
                tier.sticker ? 'border-accent/50' : 'border-border-soft'
              }`}
            >
              {tier.sticker && (
                <span className="sticker absolute -top-3 right-4 bg-accent text-bg rotate-6">{tier.sticker}</span>
              )}
              <h3 className="text-lg font-semibold text-ink-2 mb-1">{tier.name}</h3>
              <p className="text-sm text-text-soft leading-relaxed mb-5 min-h-[3rem]">{tier.desc}</p>

              <p className="text-xs text-text-muted">{t('pricing.from')}</p>
              <p className="mb-5">
                <span className="text-3xl font-semibold text-ink-2 tracking-tight">฿{tier.price}</span>
                <span className="text-sm text-text-soft ml-1.5">{tier.unit}</span>
              </p>

              <ul className="space-y-2.5 text-sm text-ink mt-auto">
                {tier.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-text-soft">{t('pricing.note')}</p>
          <a
            href={lineUrl || '#contact'}
            {...(lineUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="tilt-hover self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-2 text-bg text-sm font-medium"
          >
            <MessageCircle className="w-4 h-4" />
            {t('pricing.cta')}
          </a>
        </div>
      </div>
    </section>
  )
}
