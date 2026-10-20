import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { TechBadge } from '../components/TechBadge'
import { projects } from '../data/projects'
import { getLocalizedValue } from '../utils/helpers'
import { motion } from 'framer-motion'
import { ContactSection } from '../sections/ContactSection'
import { ArrowLeft, ArrowUpRight, Github, KeyRound, Lock, Sparkles, Target, Zap, Calendar, Briefcase, Building2 } from 'lucide-react'
import { MockSwitcher } from '../components/mocks/MockSwitcher'
import { DemoSwitcher } from '../components/demos/DemoSwitcher'

export function ProjectDetail() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const project = projects.find(p => p.slug === slug)
  const isDemo = project?.category === 'live-demo'

  if (!project) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-ink-2 mb-4">{t('notFound.projectMissing')}</h1>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-bg text-sm font-medium hover:bg-accent transition-colors"
          >
            {t('projectDetail.backBtn')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden bg-bg-soft border-b border-border-soft">
        <div aria-hidden className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none mask-radial" />

        <div className="container-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-text-soft hover:text-ink mb-8 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('projectDetail.backBtn')}
            </Link>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="kicker">
                <Sparkles className="w-3 h-3" />
                {isDemo ? t('projects.liveDemo') : t('projects.caseStudy')} · {project.year}
              </span>
              {project.nda && (
                <span className="kicker">
                  <Lock className="w-3 h-3" />
                  NDA · Anonymized
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold tracking-tight text-ink-2 mb-4 max-w-3xl leading-[1.05]">
              {getLocalizedValue(project.name, lang)}
            </h1>
            <p className="text-body-lg text-text-soft mb-6 max-w-3xl">
              {getLocalizedValue(project.type, lang)}
            </p>

            {project.headlineResult && (
              <p className="text-xl md:text-2xl text-ink-2 font-display italic leading-snug max-w-3xl mb-10">
                {getLocalizedValue(project.headlineResult, lang)}
              </p>
            )}

            {isDemo && (
              <div className="flex flex-wrap items-center gap-3 mb-10">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="tilt-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-2 text-bg text-sm font-medium">
                    {t('work.tryDemo')}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center px-5 py-2.5 rounded-full border border-dashed border-border text-sm text-text-muted">
                    {t('work.demoSoon')}
                  </span>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="tilt-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-2/20 text-ink-2 text-sm font-medium">
                    <Github className="w-4 h-4" />
                    {t('work.viewCode')}
                  </a>
                )}
                {project.demoPin && (
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-tint border border-dashed border-border text-xs font-medium text-ink">
                    <KeyRound className="w-3.5 h-3.5 text-accent" />
                    {t('work.pinLabel')}: <span className="font-mono">{project.demoPin}</span>
                  </span>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
              {[
                { icon: Briefcase, label: t('projectDetail.role'), value: getLocalizedValue(project.role, lang) },
                { icon: Calendar, label: t('projectDetail.year'), value: String(project.year) },
                { icon: Building2, label: t('projectDetail.domain'), value: getLocalizedValue(project.domain, lang) }
              ].map((m) => (
                <div key={m.label} className="bg-bg-tint border border-border-soft rounded-xl p-4">
                  <div className="flex items-center gap-2 caption-mono mb-2">
                    <m.icon className="w-3 h-3" />
                    {m.label}
                  </div>
                  <p className="font-medium text-ink text-sm">{m.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Screen: real screenshot for demos, synthetic mock UI for NDA case studies */}
      {project.demoKey && (
        <section className="relative py-12 md:py-16">
          <div className="container-max max-w-[1100px]">
            <h2 className="text-2xl font-semibold text-ink-2 tracking-tight mb-4">{t('projectDetail.demoTitle')}</h2>
            <DemoSwitcher demoKey={project.demoKey} />
            <p className="mt-3 text-xs text-text-muted leading-relaxed">🔒 {t('work.demoNote')}</p>
          </div>
        </section>
      )}

      {!project.demoKey && (project.image || project.mockKey) && (
        <section className="relative py-12 md:py-16">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-[1100px] mx-auto"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={getLocalizedValue(project.name, lang)}
                  className="w-full rounded-2xl border border-border shadow-paper"
                />
              ) : (
                <div className="rounded-2xl bg-ink-2 p-3 md:p-5 shadow-paper">
                  <MockSwitcher mockKey={project.mockKey} />
                </div>
              )}
              {project.nda && (
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted text-center mt-4">
                  Synthetic UI · demo data · NDA-safe
                </p>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-16 border-t border-border-soft">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="text-3xl font-semibold text-ink-2 mb-4 tracking-tight">{t('projectDetail.overview')}</h2>
            <p className="text-body-lg text-text-soft leading-[1.7]">
              {getLocalizedValue(project.shortDescription, lang)}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {[
              { icon: Target, label: t('projectDetail.problem'), value: project.problem },
              { icon: Zap, label: t('projectDetail.solution'), value: project.solution }
            ].map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="bg-bg-tint rounded-2xl p-6 border border-border-soft"
              >
                <div className="inline-flex w-10 h-10 rounded-lg items-center justify-center mb-4 bg-accent-soft text-accent">
                  <row.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-ink-2 mb-3">{row.label}</h3>
                <p className="text-text-soft leading-relaxed">
                  {getLocalizedValue(row.value, lang)}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h3 className="text-2xl font-semibold text-ink-2 mb-6 tracking-tight">{t('projectDetail.features')}</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.features[lang]?.map((feature, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 bg-bg-tint rounded-xl p-4 border border-border-soft"
                >
                  <span className="shrink-0 w-5 h-5 rounded-full bg-accent-soft text-accent text-xs font-semibold flex items-center justify-center mt-0.5 font-mono">
                    {idx + 1}
                  </span>
                  <span className="text-ink text-sm leading-relaxed">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h3 className="text-2xl font-semibold text-ink-2 mb-6 tracking-tight">{t('projectDetail.tech')}</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <TechBadge key={idx} variant="default">{tech}</TechBadge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-bg-tint rounded-2xl p-6 md:p-8 border border-border-soft"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <h3 className="text-2xl font-semibold text-ink-2 tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                {t('projectDetail.impact')}
              </h3>
            </div>
            <p className="text-text-soft text-body-lg leading-relaxed">
              {getLocalizedValue(project.impact, lang)}
            </p>

            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-border-soft">
                {project.metrics.map((m, i) => (
                  <div key={i} className="border-l border-border pl-3">
                    <p className="text-2xl md:text-3xl font-semibold text-ink-2 leading-none">{m.value}</p>
                    <p className="caption-mono mt-2 leading-tight">{getLocalizedValue(m.label, lang)}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-14 pt-8 border-t border-border-soft"
          >
            <p className="text-xs text-text-muted leading-relaxed">
              {isDemo ? t('projectDetail.demoPrivacy') : t('projectDetail.privacy')}
            </p>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
