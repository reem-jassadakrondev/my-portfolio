import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

const rows = [
  { id: 'PR-2024-0142', supplier: 'SUP-α-301', amount: 84500, level: 'Pending L2', status: 'pending' },
  { id: 'PR-2024-0141', supplier: 'SUP-α-127', amount: 32200, level: 'Approved', status: 'approved' },
  { id: 'PR-2024-0140', supplier: 'SUP-α-088', amount: 156800, level: 'Comparing', status: 'comparing' },
  { id: 'PR-2024-0139', supplier: 'SUP-α-301', amount: 27400, level: 'Approved', status: 'approved' },
  { id: 'PR-2024-0138', supplier: 'SUP-α-205', amount: 64000, level: 'Pending L1', status: 'pending' },
]

const formatBaht = (n) => `฿${n.toLocaleString('en-US')}`

export function ProcurementDashboard({ animate = true }) {
  return (
    <MockChrome
      title="Procurement / Pending PR Queue"
      url="internal.app/procurement"
      accent="#1B43FF"
    >
      <div className="flex h-full gap-3">
        <SidebarNav
          items={['Dashboard', 'PR', 'Suppliers', 'Compare', 'Approval', 'Reports']}
          active={1}
        />

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          {/* KPI strip */}
          <div className="grid grid-cols-3 gap-2">
            <KPITile label="PR / Month" value="142" hint="↑ 18% vs LM" />
            <KPITile label="Avg Approval" value="1.8d" hint="↓ from 4.1d" />
            <KPITile label="Source of Truth" value="01" hint="ERP-linked" />
          </div>

          {/* Table */}
          <div className="flex-1 rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden flex flex-col min-h-0">
            <div className="grid grid-cols-[1.2fr_1fr_0.9fr_1fr] px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04]">
              <span>PR ID</span>
              <span>Supplier</span>
              <span className="text-right pr-1">Amount</span>
              <span className="pl-2">Status</span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              {rows.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={animate ? { opacity: 0, x: -8 } : false}
                  whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-[1.2fr_1fr_0.9fr_1fr] px-3 py-1.5 text-[10px] font-mono text-night-text-soft items-center border-b border-white/[0.025] hover:bg-white/[0.02] tabular-nums"
                >
                  <span className="text-night-text truncate">{r.id}</span>
                  <span className="truncate">{r.supplier}</span>
                  <span className="text-right pr-1 text-night-text">{formatBaht(r.amount)}</span>
                  <span className="pl-2"><StatusPill status={r.status} /></span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom workflow stages */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.08em] text-night-text-mute">
            {['PR', 'Compare', 'L1', 'L2', 'PO'].map((step, i) => (
              <span key={i} className="flex items-center gap-1.5 sm:gap-2">
                <span className={`px-1.5 py-[2px] rounded-sm border ${i < 3 ? 'border-emerald-400/30 text-emerald-300 bg-emerald-400/10' : 'border-white/10 text-night-text-mute'}`}>
                  {step}
                </span>
                {i < 4 && <span className="text-night-text-mute opacity-30">{'→'}</span>}
              </span>
            ))}
            <span className="ml-auto opacity-60 hidden sm:inline">Cycle: 1.8d</span>
          </div>
        </div>
      </div>
    </MockChrome>
  )
}
