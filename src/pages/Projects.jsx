import { useLanguage } from '../hooks/useLanguage'
import { ProjectCard } from '../components/ProjectCard'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { CaseDemoLab } from '../sections/CaseDemoLab'

export function Projects() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-bg-soft border-b border-border-soft overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none mask-radial"
        />
        <div className="relative container-max">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-text-soft hover:text-ink mb-8 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('notFound.back')}
            </Link>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-ink-2 mb-4">
              {t('projects.title')}
            </h1>
            <p className="text-body-lg text-text-soft max-w-2xl">{t('projects.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Interactive re-creations of every case study that has one */}
      <section className="pt-section-y-sm md:pt-section-y-md">
        <div className="container-max">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-2 mb-2">{t('projects.labTitle')}</h2>
          <p className="text-text-soft mb-6 max-w-2xl">{t('projects.labSubtitle')}</p>
          <CaseDemoLab projects={projects.filter((p) => p.category === 'case-study' && p.demoKey)} />
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-section-y-md md:py-section-y">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
