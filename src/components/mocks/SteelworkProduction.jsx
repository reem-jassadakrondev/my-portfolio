import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

const lots = [
  { id: 'LOT-2024-088', stage: 'Bundle', bundles: 24, weight: 4820, status: 'stock' },
  { id: 'LOT-2024-089', stage: 'QC', bundles: 18, weight: 3640, status: 'qc' },
  { id: 'LOT-2024-090', stage: 'Cut', bundles: 12, weight: 2410, status: 'cut' },
  { id: 'LOT-2024-091', stage: 'Bundle', bundles: 30, weight: 6020, status: 'stock' },
  { id: 'LOT-2024-092', stage: 'QC', bundles: 21, weight: 4240, status: 'qc' },
]

export function SteelworkProduction({ animate = true }) {
  return (
    <MockChrome
      title="Manufacturing / Shift A · 14:32"
      url="internal.app/production"
      accent="#10B981"
    >
      <div className="flex h-full gap-3">
        <SidebarNav
          items={['Shift', 'Lots', 'Bundles', 'QC', 'Stock', 'Reports']}
          active={1}
        />

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <KPITile label="Active Lots" value="24" hint="3 stages" />
            <KPITile label="FG / Shift" value="312" hint="bundles" />
            <KPITile label="QC Pass Rate" value="98.2%" hint="↑ 0.4 pp" />
          </div>

          <div className="flex-1 rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden flex flex-col min-h-0">
            <div className="grid grid-cols-[1.1fr_0.8fr_0.7fr_0.9fr_0.8fr] px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04]">
              <span>Lot ID</span>
              <span>Stage</span>
              <span className="text-right pr-1">Bundles</span>
              <span className="text-right pr-1">Wt (kg)</span>
              <span className="pl-2">Status</span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              {lots.map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={animate ? { opacity: 0, x: -8 } : false}
                  whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-[1.1fr_0.8fr_0.7fr_0.9fr_0.8fr] px-3 py-1.5 text-[10px] font-mono text-night-text-soft items-center border-b border-white/[0.025] tabular-nums"
                >
                  <span className="text-night-text truncate">{l.id}</span>
                  <span>{l.stage}</span>
                  <span className="text-right pr-1">{l.bundles}</span>
                  <span className="text-right pr-1 text-night-text">{l.weight.toLocaleString()}</span>
                  <span className="pl-2"><StatusPill status={l.status} /></span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.08em] text-night-text-mute">
            {['Raw', 'Cut', 'QC', 'Bundle', 'Stock'].map((step, i) => (
              <span key={i} className="flex items-center gap-1.5 sm:gap-2">
                <span className={`px-1.5 py-[2px] rounded-sm border ${i < 4 ? 'border-emerald-400/30 text-emerald-300 bg-emerald-400/10' : 'border-white/10 text-night-text-mute'}`}>
                  {step}
                </span>
                {i < 4 && <span className="text-night-text-mute opacity-30">{'→'}</span>}
              </span>
            ))}
            <span className="ml-auto opacity-60 hidden sm:inline">Trace: Lot→Bundle</span>
          </div>
        </div>
      </div>
    </MockChrome>
  )
}
