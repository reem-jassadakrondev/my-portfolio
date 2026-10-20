import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

const groups = [
  { name: 'Procurement-Approval', last: 'PR-2024-0142 · ฿84,500', time: '14:32', status: 'pending', dot: '#F59E0B' },
  { name: 'Field-Ops-North', last: 'PRJ-201 verified by CS-T3', time: '14:18', status: 'approved', dot: '#10B981' },
  { name: 'Manager-Review-L2', last: 'PO-0098 cleared', time: '13:55', status: 'approved', dot: '#10B981' },
  { name: 'Production-Shift-A', last: 'LOT-090 → QC stage', time: '13:42', status: 'routed', dot: '#A78BFA' },
  { name: 'Warehouse-Inbound', last: 'BUNDLE-2401 received', time: '13:20', status: 'read', dot: '#6B7280' },
]

export function MessagingApproval({ animate = true }) {
  return (
    <MockChrome
      title="Messaging Hub / LINE OA"
      url="internal.app/notify"
      accent="#10B981"
    >
      <div className="flex h-full gap-3">
        <SidebarNav
          items={['Inbox', 'Routes', 'Templates', 'Groups', 'Logs', 'Settings']}
          active={0}
        />

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <KPITile label="Routed Today" value="28" hint="zero manual" />
            <KPITile label="Avg Response" value="4m" hint="↓ from 38m" />
            <KPITile label="Groups Active" value="12" hint="LINE OA" />
          </div>

          <div className="flex-1 rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden flex flex-col min-h-0">
            <div className="px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04] flex items-center gap-2">
              <span>Routing log</span>
              <span className="ml-auto opacity-60">Last 60min</span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              {groups.map((g, i) => (
                <motion.div
                  key={g.name}
                  initial={animate ? { opacity: 0, y: 6 } : false}
                  whileInView={animate ? { opacity: 1, y: 0 } : undefined}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-2 px-3 py-2 text-[10px] font-mono text-night-text-soft border-b border-white/[0.025]"
                >
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: g.dot }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-night-text truncate">{g.name}</span>
                      <span className="text-[8px] opacity-50 shrink-0">{g.time}</span>
                    </div>
                    <span className="truncate text-night-text-mute text-[9px]">{g.last}</span>
                  </div>
                  <StatusPill status={g.status} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.08em] text-night-text-mute">
            <span className="px-1.5 py-[2px] rounded-sm border border-violet-400/30 text-violet-300 bg-violet-400/10">
              1-click approval
            </span>
            <span>·</span>
            <span>LINE OA + Custom API</span>
            <span className="ml-auto opacity-60 hidden sm:inline">10+ groups routed</span>
          </div>
        </div>
      </div>
    </MockChrome>
  )
}
