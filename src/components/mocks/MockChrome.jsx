import { motion } from 'framer-motion'

// Shared dark "device" frame used by every mock UI.
// Renders a fake browser bar + scoped content area at 16:10.
export function MockChrome({ title, url, children, accent = '#6E58FF', actions }) {
  return (
    <div className="browser-mock-dark relative w-full aspect-[16/10] flex flex-col">
      {/* Window chrome */}
      <div className="browser-mock-bar-dark relative">
        <span className="browser-dot-dark" />
        <span className="browser-dot-dark" />
        <span className="browser-dot-dark" />
        <div className="ml-3 flex-1 min-w-0 flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
          <span className="text-[10px] font-mono text-night-text-mute truncate uppercase tracking-[0.08em]">
            {url || 'internal.app'}
          </span>
        </div>
        {actions || (
          <div className="hidden sm:flex items-center gap-1.5 pl-2">
            <span className="w-5 h-1 rounded-full bg-white/8" />
            <span className="w-5 h-1 rounded-full bg-white/8" />
            <span className="w-5 h-1 rounded-full bg-white/8" />
          </div>
        )}
      </div>

      {/* App content */}
      <div className="relative flex-1 overflow-hidden">
        {/* App-level breadcrumb */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 left-0 right-0 px-4 py-2 flex items-center gap-2 text-[10px] font-mono text-night-text-mute uppercase tracking-[0.08em] border-b border-white/[0.04] bg-white/[0.015] z-10"
          >
            <span className="opacity-50">{'>'}</span>
            <span className="text-night-text-soft">{title}</span>
          </motion.div>
        )}
        <div className="absolute inset-0 pt-9 px-3 sm:px-4 pb-3 sm:pb-4 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  )
}

// Reusable bits
export function StatusPill({ status, accent }) {
  const styles = {
    approved: 'bg-emerald-400/12 text-emerald-300 border-emerald-400/20',
    pending: 'bg-amber-400/12 text-amber-300 border-amber-400/20',
    comparing: 'bg-sky-400/12 text-sky-300 border-sky-400/20',
    rejected: 'bg-rose-400/12 text-rose-300 border-rose-400/20',
    read: 'bg-white/8 text-night-text-soft border-white/8',
    routed: 'bg-violet-400/12 text-violet-300 border-violet-400/20',
    cleared: 'bg-emerald-400/12 text-emerald-300 border-emerald-400/20',
    qc: 'bg-sky-400/12 text-sky-300 border-sky-400/20',
    cut: 'bg-amber-400/12 text-amber-300 border-amber-400/20',
    stock: 'bg-emerald-400/12 text-emerald-300 border-emerald-400/20',
  }
  const cls = styles[status] || styles.pending
  const label = status?.toUpperCase?.() || ''
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full text-[9px] font-mono uppercase tracking-[0.08em] border ${cls}`}>
      <span className="w-1 h-1 rounded-full bg-current" />
      {label}
    </span>
  )
}

export function KPITile({ label, value, hint }) {
  return (
    <div className="flex flex-col px-3 py-2 rounded-md border border-white/[0.06] bg-white/[0.02]">
      <span className="text-[8px] sm:text-[9px] font-mono text-night-text-mute uppercase tracking-[0.12em] truncate">
        {label}
      </span>
      <span className="text-sm sm:text-base font-semibold text-night-text tabular-nums mt-0.5 leading-none">
        {value}
      </span>
      {hint && (
        <span className="text-[8px] font-mono text-night-text-mute mt-1 truncate">
          {hint}
        </span>
      )}
    </div>
  )
}

export function SidebarNav({ items, active }) {
  return (
    <div className="w-[78px] shrink-0 flex flex-col gap-0.5 pr-2 border-r border-white/[0.04]">
      {items.map((it, i) => (
        <div
          key={i}
          className={`flex items-center gap-1.5 px-1.5 py-1 rounded text-[9px] font-mono uppercase tracking-[0.06em] ${
            i === active
              ? 'bg-white/[0.06] text-night-text'
              : 'text-night-text-mute'
          }`}
        >
          <span
            className={`w-1 h-1 rounded-full ${
              i === active ? 'bg-accent-iris' : 'bg-white/15'
            }`}
          />
          <span className="truncate">{it}</span>
        </div>
      ))}
    </div>
  )
}
