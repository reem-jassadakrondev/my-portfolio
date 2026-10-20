import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react'
import { getLocalizedValue } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { MockSwitcher } from './mocks/MockSwitcher'

export function ProjectCard({ project, index = 0 }) {
  const { lang, t } = useLanguage()
  const isDemo = project.category === 'live-demo'
  const href = `/projects/${project.slug}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6, rotate: index % 2 ? 0.6 : -0.6 }}
      className="group relative rounded-2xl bg-bg-tint border border-border-soft shadow-paper"
    >
      <Link to={href} className="block relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-ink-2">
        {project.image ? (
          <img
            src={project.image}
            alt={getLocalizedValue(project.name, lang)}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : project.mockKey ? (
          <div className="absolute inset-0 p-3 transition-transform duration-500 group-hover:scale-[1.03]">
            <MockSwitcher mockKey={project.mockKey} animate={false} />
          </div>
        ) : (
          <div className="absolute inset-0 bg-bg-soft flex items-center justify-center">
            <span className="text-sm text-text-muted">{getLocalizedValue(project.name, lang)}</span>
          </div>
        )}
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-bg-tint/90 font-mono text-[11px] text-ink">
          {project.year}
        </span>
      </Link>

      <span
        className={`sticker absolute -top-3 left-4 ${
          isDemo || project.demoKey ? 'bg-accent text-bg -rotate-3' : 'bg-bg-tint text-ink border border-border -rotate-2'
        }`}
      >
        {isDemo ? <Sparkles className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
        {isDemo ? t('projects.liveDemo') : project.demoKey ? t('projects.tryDemo') : t('work.ndaSticker')}
      </span>

      <div className="p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted mb-2 eyebrow">
          {getLocalizedValue(project.domain, lang)}
        </p>
        <h3 className="text-xl font-semibold text-ink-2 mb-2 tracking-tight group-hover:text-accent transition-colors">
          <Link to={href}>{getLocalizedValue(project.name, lang)}</Link>
        </h3>
        <p className="text-sm text-text-soft mb-5 line-clamp-2 leading-relaxed">
          {getLocalizedValue(project.shortDescription, lang)}
        </p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <span key={tech} className="px-2 py-0.5 rounded-md bg-bg-soft font-mono text-[10px] text-text-soft">
                {tech}
              </span>
            ))}
          </div>
          <Link
            to={href}
            aria-label={isDemo ? t('projects.viewDemo') : t('projects.viewCase')}
            className="shrink-0 w-9 h-9 rounded-full border border-border grid place-items-center text-ink group-hover:bg-accent group-hover:border-accent group-hover:text-bg group-hover:-rotate-12 transition-all duration-300"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
