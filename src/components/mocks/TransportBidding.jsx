import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

const bids = [
  { carrier: 'CARRIER-β-12', truck: '10W · 12m', price: '฿18,500', eta: 'D+1 08:00', status: 'approved', best: true },
  { carrier: 'CARRIER-β-07', truck: '10W · 12m', price: '฿19,200', eta: 'D+1 10:30', status: 'comparing' },
  { carrier: 'CARRIER-β-31', truck: '6W · 7m', price: '฿21,000', eta: 'D+1 13:00', status: 'comparing' },
  { carrier: 'CARRIER-β-04', truck: '10W · 12m', price: '฿22,400', eta: 'D+2 07:00', status: 'rejected' },
]

const legs = ['Posted', 'Bidding', 'Selected', 'In transit', 'Delivered']

export function TransportBidding({ animate = true }) {
  return (
    <MockChrome title="Transport / Job TJ-2025-118 · Bids" url="internal.app/transport" accent="#F59E0B">
      <div className="flex h-full gap-3">
        <SidebarNav items={['Jobs', 'Bids', 'Carriers', 'Tracking', 'POD files', 'Reports']} active={1} />

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <KPITile label="Open jobs" value="7" hint="this week" />
            <KPITile label="Bids / job" value="4.2" hint="avg carriers" />
            <KPITile label="Saved vs ref" value="-11%" hint="lowest bid" />
          </div>

          <div className="flex-1 rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden flex flex-col min-h-0">
            <div className="grid grid-cols-[1.3fr_1fr_0.9fr_0.9fr_auto] gap-2 px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04]">
              <span>Carrier</span>
              <span>Truck</span>
              <span className="text-right">Price</span>
              <span>ETA</span>
              <span>Status</span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              {bids.map((b, i) => (
                <motion.div
                  key={b.carrier}
                  initial={animate ? { opacity: 0, x: -6 } : false}
                  whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`grid grid-cols-[1.3fr_1fr_0.9fr_0.9fr_auto] gap-2 items-center px-3 py-2 text-[10px] font-mono border-b border-white/[0.025] ${
                    b.best ? 'bg-emerald-400/[0.06] text-night-text' : 'text-night-text-soft'
                  }`}
                >
                  <span className="truncate">{b.carrier}</span>
                  <span className="truncate text-night-text-mute">{b.truck}</span>
                  <span className="text-right tabular-nums">{b.price}</span>
                  <span className="truncate text-night-text-mute">{b.eta}</span>
                  <StatusPill status={b.status} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.06em]">
            {legs.map((leg, i) => (
              <span key={leg} className="flex items-center gap-1">
                <span
                  className={`px-1.5 py-[2px] rounded-sm border ${
                    i <= 2
                      ? 'border-amber-400/30 text-amber-300 bg-amber-400/10'
                      : 'border-white/10 text-night-text-mute'
                  }`}
                >
                  {leg}
                </span>
                {i < legs.length - 1 && <span className="text-night-text-mute">→</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </MockChrome>
  )
}
