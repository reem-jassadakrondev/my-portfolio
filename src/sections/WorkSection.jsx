import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Github, KeyRound, Sparkles } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { projects } from '../data/projects'
import { getLocalizedValue } from '../utils/helpers'
import { CaseDemoLab } from './CaseDemoLab'
import { SectionHeading } from '../components/SectionHeading'

// Screenshot in a browser frame that tilts slightly toward the cursor
function TiltScreen({ project }) {
  const { lang } = useLanguage()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div style={{ rotateX, rotateY }}>
        <Link
          to={`/projects/${project.slug}`}
          className="relative block rounded-2xl overflow-hidden border border-border bg-bg-soft shadow-paper"
        >
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-bg-tint">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-3 font-mono text-[11px] text-text-muted truncate">{project.slug} · demo</span>
          </div>
          <img
            src={project.image}
            alt={getLocalizedValue(project.name, lang)}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover object-top"
          />
        </Link>
      </motion.div>
    </div>
  )
}

function DemoShowcase({ project, flip = false }) {
  const { t, lang } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-10 items-center rounded-3xl bg-bg-tint border border-border-soft shadow-paper p-4 md:p-6 lg:p-8"
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <TiltScreen project={project} />
      </div>

      <span
        className={`sticker absolute -top-4 bg-accent text-bg text-sm ${flip ? 'right-8 rotate-6' : 'left-8 -rotate-6'}`}
      >
        <Sparkles className="w-3.5 h-3.5" />
        {t('work.demoSticker')}
      </span>

      <div className={`px-2 pb-2 lg:px-0 lg:pb-0 ${flip ? 'lg:order-1' : ''}`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted mb-3 eyebrow">
          {t('work.demoKicker')}
        </p>
        <h3 className="text-2xl md:text-3xl font-semibold text-ink-2 tracking-tight mb-4">
          {getLocalizedValue(project.name, lang)}
        </h3>
        <p className="text-text-soft leading-relaxed mb-5">{getLocalizedValue(project.shortDescription, lang)}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded-md bg-bg-soft font-mono text-[10px] text-text-soft">
              {tech}
            </span>
          ))}
        </div>

        {project.demoPin && (
          <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-soft border border-dashed border-border text-xs font-medium text-ink mb-6">
            <KeyRound className="w-3.5 h-3.5 text-accent" />
            {t('work.pinLabel')}: <span className="font-mono">{project.demoPin}</span>
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tilt-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-2 text-bg text-sm font-medium"
            >
              {t('work.tryDemo')}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <span className="inline-flex items-center px-5 py-2.5 rounded-full border border-dashed border-border text-sm text-text-muted">
              {t('work.demoSoon')}
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tilt-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-2/20 text-ink-2 text-sm font-medium"
            >
              <Github className="w-4 h-4" />
              {t('work.viewCode')}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function WorkSection() {
  const { t } = useLanguage()
  const demos = projects.filter((p) => p.category === 'live-demo' && p.featured)
  const caseStudies = projects.filter((p) => p.category === 'case-study' && p.featured)

  return (
    <section id="work" className="py-section-y-sm md:py-section-y-md">
      <div className="container-max">
        <SectionHeading kicker={t('work.kicker')} title={t('work.title')} subtitle={t('work.subtitle')} />

        <div className="space-y-12 mb-16">
          {demos.map((p, i) => (
            <DemoShowcase key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted mb-1 eyebrow">{t('work.caseKicker')}</p>
            <p className="text-sm text-text-soft max-w-xl">{t('work.caseNote')}</p>
          </div>
          <Link to="/projects" className="tilt-hover self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-ink">
            {t('work.allProjects')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CaseDemoLab projects={caseStudies.filter((p) => p.demoKey)} />
      </div>
    </section>
  )
}
