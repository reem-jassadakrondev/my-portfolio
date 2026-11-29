import { motion } from 'framer-motion'
import { MockChrome, StatusPill, KPITile, SidebarNav } from './MockChrome'

// Data-driven card thumbnail: sidebar + 3 KPIs + a status table.
// Same dark look as the hand-built mocks; all values are synthetic.
export function TableMock({ config, animate = true }) {
  const { title, url, accent, nav, kpis, cols, rows } = config
  const grid = { gridTemplateColumns: `repeat(${cols.length - 1}, minmax(0, 1fr)) 0.9fr` }
  return (
    <MockChrome title={title} url={url} accent={accent}>
      <div className="flex h-full gap-3">
        <SidebarNav items={nav} active={0} />
        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div className="grid grid-cols-3 gap-2">
            {kpis.map(([label, value, hint]) => (
              <KPITile key={label} label={label} value={value} hint={hint} />
            ))}
          </div>
          <div className="flex-1 rounded-md border border-white/[0.06] bg-white/[0.015] overflow-hidden min-h-0">
            <div style={grid} className="grid px-3 py-1.5 text-[8px] font-mono uppercase tracking-[0.1em] text-night-text-mute border-b border-white/[0.04]">
              {cols.map((c) => (
                <span key={c} className="truncate">{c}</span>
              ))}
            </div>
            {rows.map((r, i) => (
              <motion.div
                key={r[0]}
                initial={animate ? { opacity: 0, x: -8 } : false}
                whileInView={animate ? { opacity: 1, x: 0 } : undefined}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                style={grid}
                className="grid px-3 py-1.5 text-[10px] font-mono text-night-text-soft items-center border-b border-white/[0.025] tabular-nums"
              >
                {r.slice(0, -1).map((cell, k) => (
                  <span key={k} className={`truncate ${k === 0 ? 'text-night-text' : ''}`}>{cell}</span>
                ))}
                <span><StatusPill status={r[r.length - 1]} /></span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MockChrome>
  )
}

export const tableMocks = {
  'store-req': {
    title: 'Store / Requisitions', url: 'internal.app/store-req', accent: '#F59E0B',
    nav: ['Requests', 'Packing', 'Issued', 'Items', 'History'],
    kpis: [['Pending', '9', 'awaiting approval'], ['Packing', '4', 'store queue'], ['Issued', '126', 'this month']],
    cols: ['Doc', 'Dept', 'Items', 'Status'],
    rows: [['SR-0418', 'QC', '3', 'pending'], ['SR-0417', 'MAINT', '5', 'approved'], ['SR-0416', 'WH', '2', 'stock'], ['SR-0415', 'ELEC', '4', 'rejected'], ['SR-0414', 'QC', '1', 'stock']],
  },
  'hr-ot': {
    title: 'HR / Leave & OT', url: 'internal.app/hr', accent: '#34D399',
    nav: ['Requests', 'Approve', 'Rights', 'Staff', 'Reports'],
    kpis: [['Leave Today', '6', 'of 142 staff'], ['OT Hours', '318', 'this month'], ['To Approve', '11', 'managers']],
    cols: ['Emp', 'Type', 'Days/Hrs', 'Status'],
    rows: [['EMP-021', 'Vacation', '2 d', 'approved'], ['EMP-087', 'OT', '3 h', 'pending'], ['EMP-034', 'Sick', '1 d', 'approved'], ['EMP-112', 'Personal', '1 d', 'pending'], ['EMP-009', 'OT', '4 h', 'rejected']],
  },
  maint: {
    title: 'Maintenance / Repair Jobs', url: 'internal.app/maintenance', accent: '#60A5FA',
    nav: ['Requests', 'Approve', 'Jobs', 'Assets', 'Techs'],
    kpis: [['Open', '7', '2 urgent'], ['In Repair', '3', 'technicians'], ['Closed', '41', 'this month']],
    cols: ['Job', 'Asset', 'Tech', 'Status'],
    rows: [['MR-0142', 'AS-024', 'T-B', 'pending'], ['MR-0141', 'AS-011', '—', 'pending'], ['MR-0140', 'AS-037', 'T-A', 'approved'], ['MR-0138', 'AS-052', 'T-A', 'cleared'], ['MR-0137', 'AS-019', 'T-C', 'cleared']],
  },
  wms: {
    title: 'WMS / Tag Scan', url: 'internal.app/wms', accent: '#22D3EE',
    nav: ['Inbound', 'Put-away', 'Outbound', 'Count', 'Tags'],
    kpis: [['Tags', '1,284', 'in stock'], ['Scanned', '96', 'this shift'], ['Count Match', '100%', 'last cycle']],
    cols: ['Tag', 'SKU', 'Loc', 'Status'],
    rows: [['TG-0005', 'SKU-5101', '—', 'pending'], ['TG-0004', 'SKU-5330', 'B-01-1', 'stock'], ['TG-0003', 'SKU-5214', 'B-01-1', 'stock'], ['TG-0002', 'SKU-5101', 'A-01-2', 'qc'], ['TG-0001', 'SKU-5101', 'OUT', 'cleared']],
  },
  export: {
    title: 'Export / Invoices', url: 'internal.app/export', accent: '#F472B6',
    nav: ['Proforma', 'Commercial', 'SKU', 'Terms', 'PDF'],
    kpis: [['Proforma', '12', 'this month'], ['Commercial', '9', 'issued'], ['Mismatch', '0', 'single source']],
    cols: ['Doc', 'Country', 'Terms', 'Status'],
    rows: [['PI-0091', 'VN', 'T/T 30%', 'pending'], ['CI-0088', 'KH', 'L/C', 'approved'], ['PI-0090', 'MM', 'T/T', 'comparing'], ['CI-0087', 'LA', 'T/T', 'approved'], ['CI-0086', 'VN', 'L/C', 'approved']],
  },
}
