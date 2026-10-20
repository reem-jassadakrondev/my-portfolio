import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { CountUp } from '../components/CountUp'

// Split into user-perceived characters so Thai vowels/tone marks stay attached
function graphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(text)].map((s) => s.segment)
  }
  return Array.from(text)
}

function BouncyName({ text }) {
  return (
    <span className="inline-flex" aria-label={text}>
      {graphemes(text).map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          aria-hidden
          className="inline-block cursor-default"
          initial={{ y: 48, opacity: 0, rotate: 8 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 380, damping: 18 }}
          whileHover={{ y: -10, rotate: -8, color: '#E4572E', transition: { type: 'spring', stiffness: 500, damping: 10 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function Scribble() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      className="absolute left-0 -bottom-1.5 w-full h-3 text-accent"
    >
      <motion.path
        d="M3 14 C 60 3, 130 4, 180 10 S 268 17, 297 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: 'easeInOut' }}
      />
    </svg>
  )
}

function PortraitCard() {
  const { t } = useLanguage()
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: 2 }}
      transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      className="group relative w-full max-w-[240px] lg:max-w-[340px] mx-auto"
    >
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-bg-tint shadow-paper border border-border-soft">
        {hasPhoto ? (
          <img
            src="/images/profile/reem.jpg"
            alt={t('hero.photoAlt')}
            onError={() => setHasPhoto(false)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-dot-grid flex flex-col items-center justify-center gap-4">
            <span className="w-28 h-28 rounded-[28px] bg-ink-2 text-bg grid place-items-center text-6xl font-semibold -rotate-6">
              R
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">dev reem</span>
          </div>
        )}
      </div>

      <span className="sticker absolute -top-3 -left-4 bg-accent text-bg -rotate-6">{t('hero.stickerA')}</span>
      <span className="sticker absolute bottom-8 -right-5 bg-ink-2 text-bg rotate-3">{t('hero.stickerB')}</span>
    </motion.div>
  )
}

export function HeroSection() {
  const { t } = useLanguage()
  const stats = t('hero.stats')
  const lineUrl = t('contact.lineUrl')

  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="container-max grid lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-10 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-tint border border-border-soft text-sm text-ink mb-8"
          >
            <span className="relative flex w-2 h-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-success" />
              <span className="relative w-2 h-2 rounded-full bg-success" />
            </span>
            {t('hero.available')}
            <span className="text-text-muted">· {t('contact.response')}</span>
          </motion.p>

          <p className="text-lg text-text-soft mb-1">
            {t('hero.hello')}{' '}
            <motion.span
              aria-hidden
              className="inline-block origin-[70%_70%]"
              animate={{ rotate: [0, 16, -8, 16, -4, 10, 0] }}
              transition={{ duration: 1.6, delay: 0.6, repeat: Infinity, repeatDelay: 3 }}
            >
              👋
            </motion.span>
          </p>
          <h1 className="text-[64px] md:text-[96px] font-bold leading-none tracking-tight text-ink-2 mb-3">
            <BouncyName text={t('hero.name')} />
          </h1>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.12em] text-text-muted mb-8 eyebrow">
            {t('hero.role')}
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-2xl md:text-[34px] font-semibold leading-[1.45] text-ink-2 mb-5 max-w-xl"
          >
            {t('hero.h1.line1')}{' '}
            <span className="relative inline-block text-accent">
              {t('hero.h1.accent')}
              <Scribble />
            </span>{' '}
            {t('hero.h1.line2')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-body-lg text-text-soft max-w-xl mb-8"
          >
            {t('hero.subheadline')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href={lineUrl || '#contact'}
              {...(lineUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="tilt-hover inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-2 text-bg font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              {t('hero.cta.primary')}
            </a>
            <a
              href="#work"
              className="tilt-hover inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink-2/20 text-ink-2 font-medium"
            >
              {t('hero.cta.secondary')}
              <ArrowDown className="w-4 h-4" />
            </a>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 max-w-xl">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.08 }}
                className="border-l-2 border-accent/40 pl-3"
              >
                <p className="text-2xl md:text-3xl font-semibold text-ink-2 leading-none">
                  <CountUp value={s.value} delay={1 + i * 0.08} />
                </p>
                <p className="text-xs text-text-soft mt-1.5 leading-snug">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <PortraitCard />
      </div>
    </section>
  )
}
