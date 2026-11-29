import { motion } from 'framer-motion'
import { Clock, Github, Globe2, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export function ContactSection() {
  const { t } = useLanguage()
  const lineUrl = t('contact.lineUrl')
  const email = t('contact.email')

  const info = [
    ...(lineUrl ? [{ icon: MessageCircle, label: t('contact.lineLabel'), value: t('contact.lineCta'), href: lineUrl, external: true }] : []),
    { icon: Mail, label: t('contact.emailLabel'), value: email, href: `mailto:${email}` },
    { icon: Phone, label: t('contact.phoneLabel'), value: t('contact.phone'), href: `tel:${t('contact.phoneTel')}` },
    { icon: MapPin, label: t('contact.locationLabel'), value: t('contact.location') },
    { icon: Globe2, label: t('contact.languagesLabel'), value: t('contact.languages') },
    { icon: Clock, label: t('contact.responseLabel'), value: t('contact.response') },
  ]

  return (
    <section id="contact" className="py-section-y-sm md:py-section-y-md">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 rounded-3xl bg-ink-2 text-bg p-8 md:p-12 overflow-hidden"
        >
          <div aria-hidden className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent mb-3 eyebrow">
              <span className="w-6 h-0.5 bg-accent rounded-full" />
              {t('contact.kicker')}
            </p>
            <h2 className="text-3xl md:text-[44px] font-semibold tracking-tight leading-[1.2] mb-4">{t('contact.title')}</h2>
            <p className="text-bg/70 text-body-lg max-w-md mb-8">{t('contact.subtitle')}</p>

            <div className="flex flex-wrap gap-3">
              {lineUrl ? (
                <a
                  href={lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-line-green text-white font-medium hover:-rotate-3 hover:scale-105 transition-transform"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t('contact.lineCta')}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-dashed border-bg/30 text-bg/60">
                  <MessageCircle className="w-4 h-4" />
                  {t('contact.lineSoon')}
                </span>
              )}
              <a
                href={`mailto:${email}`}
                className="tilt-hover inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bg text-ink-2 font-medium"
              >
                <Mail className="w-4 h-4" />
                {email}
              </a>
            </div>
          </div>

          <div className="relative">
            <ul className="divide-y divide-bg/10">
              {info.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label} className="flex items-center gap-4 py-3.5">
                  <Icon className="w-4 h-4 text-accent shrink-0" />
                  <span className="w-24 shrink-0 text-sm text-bg/50">{label}</span>
                  {href ? (
                    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-bg hover:text-accent break-all">{value}</a>
                  ) : (
                    <span className="text-bg">{value}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex gap-2 mt-6">
              {[
                { icon: Github, href: t('contact.github'), label: 'GitHub' },
                { icon: Linkedin, href: t('contact.linkedin'), label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-bg/20 grid place-items-center hover:bg-accent hover:border-accent hover:-rotate-12 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
