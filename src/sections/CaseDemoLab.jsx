import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, HardHat, Ship, ClipboardList, Factory, FileText, MessageSquare, ScanLine, Truck, Wrench } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { getLocalizedValue } from '../utils/helpers'
import { DemoSwitcher } from '../components/demos/DemoSwitcher'

const icons = { 'pr-tracker': FileText, 'steel-trace': Factory, 'transport-bid': Truck, 'line-notify': MessageSquare, 'maint-repair': Wrench, 'wms-scan': ScanLine, 'store-req': ClipboardList, 'leave-ot': CalendarDays, 'field-install': HardHat, 'export-docs': Ship }

// Tabbed playground of the interactive case-study re-creations
export function CaseDemoLab({ projects }) {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState(projects[0]?.demoKey)
  const current = projects.find((p) => p.demoKey === active)
  if (!current) return null

  return (
    <div className="rounded-3xl bg-bg-tint border border-border-soft shadow-paper p-3 md:p-5">
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-3 mb-3 border-b border-border-soft">
        {projects.map((p) => {
          const Icon = icons[p.demoKey]
          const on = p.demoKey === active
          return (
            <button
              key={p.demoKey}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => setActive(p.demoKey)}
              className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
                on ? 'text-bg' : 'text-text-soft hover:text-ink'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="lab-pill"
                  className="absolute inset-0 rounded-full bg-ink-2"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <Icon className="relative w-4 h-4" />
              <span className="relative">{getLocalizedValue(p.name, lang)}</span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 px-1 mb-4">
        <div className="max-w-2xl">
          <p className="text-sm text-text-soft">{getLocalizedValue(current.shortDescription, lang)}</p>
          {current.metrics && (
            <div className="flex flex-wrap gap-2 mt-2">
              {current.metrics.map((m) => (
                <span key={m.value} className="px-2 py-0.5 rounded-md bg-accent-soft text-accent text-xs font-medium">
                  {m.value} · {getLocalizedValue(m.label, lang)}
                </span>
              ))}
            </div>
          )}
        </div>
        <Link
          to={`/projects/${current.slug}`}
          className="tilt-hover shrink-0 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-ink"
        >
          {t('work.readCase')}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <DemoSwitcher demoKey={active} />
        </motion.div>
      </AnimatePresence>

      <p className="mt-3 px-1 text-xs text-text-muted leading-relaxed">🔒 {t('work.demoNote')}</p>
    </div>
  )
}
