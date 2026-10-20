import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

const orders = [
  { id: 'PRJ-201', site: 'SITE-NW-018', steps: 3, total: 4, owner: 'Field-T2', status: 'pending' },
  { id: 'PRJ-200', site: 'SITE-NE-042', steps: 4, total: 4, owner: 'Field-T1', status: 'cleared' },
  { id: 'PRJ-199', site: 'SITE-CW-007', steps: 2, total: 4, owner: 'CS-T3', status: 'pending' },
  { id: 'PRJ-198', site: 'SITE-NW-011', steps: 4, total: 4, owner: 'Field-T2', status: 'cleared' },
  { id: 'PRJ-197', site: 'SITE-SE-029', steps: 3, total: 4, owner: 'CS-T1', status: 'comparing' },
]

const verifySteps = ['CS Verify', 'Material Req', 'Field Confirm', 'Close-out']

export function FieldInstallation({ animate = true }) {
  return (
    <MockChrome
      title="Field Ops / Project Orders"
      url="internal.app/field-install"
      accent="#A78BFA"
    >
      <div className="flex h-full gap-3">
        <SidebarNav
          items={['Orders', 'Material', 'Verify', 'Sites', 'Teams', 'History']}
          active={0}
        />

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <KPITile label="Open Orders" value="18" hint="across 4 sites" />
            <KPITile label="Verified" value="14" hint="78% done" />
            <KPITile label="Duplicate Stop" value="0" hint="4-step gate" />
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-3 min-h-0">
            {/* Orders list */}
            <div className="rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden flex flex-col min-h-0">
              <div className="grid grid-cols-[0.9fr_1.1fr_0.7fr_0.9fr_0.8fr] px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04]">
                <span>Order</span>
                <span>Site</span>
                <span className="text-right pr-1">Step</span>
                <span>Owner</span>
                <span className="pl-2">Status</span>
              </div>
              <div className="flex-1 min-h-0 overflow-hidden">
                {orders.map((o, i) => (
                  <motion.div
                    key={o.id}
                    initial={animate ? { opacity: 0, x: -8 } : false}
                    whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-[0.9fr_1.1fr_0.7fr_0.9fr_0.8fr] px-3 py-1.5 text-[10px] font-mono text-night-text-soft items-center border-b border-white/[0.025] tabular-nums"
                  >
                    <span className="text-night-text truncate">{o.id}</span>
                    <span className="truncate">{o.site}</span>
                    <span className="text-right pr-1">{o.steps}/{o.total}</span>
                    <span className="truncate">{o.owner}</span>
                    <span className="pl-2"><StatusPill status={o.status} /></span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Verification checklist */}
            <div className="hidden md:flex rounded-md border border-white/[0.06] bg-white/[0.015] flex-col p-3 gap-2">
              <div className="text-[9px] font-mono uppercase tracking-[0.1em] text-night-text-mute mb-1">
                Verify · PRJ-201
              </div>
              {verifySteps.map((s, i) => {
                const done = i < 3
                return (
                  <motion.div
                    key={s}
                    initial={animate ? { opacity: 0, x: 6 } : false}
                    whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.2 + i * 0.05 }}
                    className="flex items-center gap-2 text-[10px] text-night-text-soft"
                  >
                    <span className={`w-3 h-3 rounded-[3px] border flex items-center justify-center ${done ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-300' : 'border-white/15'}`}>
                      {done && <span className="text-[8px] leading-none">✓</span>}
                    </span>
                    <span className={done ? 'text-night-text' : ''}>{s}</span>
                    <span className="ml-auto text-[8px] font-mono opacity-50">{done ? 'DONE' : 'WAIT'}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </MockChrome>
  )
}
