import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Minus, Plus, ShoppingCart, Trophy } from 'lucide-react'
import { thTime } from './DemoFrame'
import { prApprovers, prCatalog, prDepartments, prExecLimit, prSuppliers } from '../../data/gmDemos'

const baht = (n) => n.toLocaleString('th-TH', { maximumFractionDigits: 0 })
const STAGES = ['1 · เลือกสินค้าลงตะกร้า', '2 · เทียบราคา Supplier', '3 · ส่งอนุมัติ']

// The purchasing side of the PR demo: build a cart, compare quotes, run the
// approval chain. When approved, hands a PR (step 4: PO approved) to the tracker.
export function PrCreatePanel({ nextNo, onDone }) {
  const [stage, setStage] = useState(0)
  const [cart, setCart] = useState({})
  const [dept, setDept] = useState(prDepartments[1])
  const [pick, setPick] = useState(null)
  const [approved, setApproved] = useState([])
  const [times, setTimes] = useState({ created: null, approvals: [] })

  const lines = Object.entries(cart).map(([code, qty]) => ({ ...prCatalog.find((c) => c.code === code), qty }))
  const base = lines.reduce((n, l) => n + l.price * l.qty, 0)
  const quotes = prSuppliers.map((s) => ({ ...s, total: Math.round(base * s.factor) }))
  const cheapest = quotes.reduce((a, b) => (b.total < a.total ? b : a), quotes[0])
  const chosen = quotes.find((q) => q.name === pick)
  const chain = chosen && chosen.total > prExecLimit ? prApprovers : prApprovers.slice(0, 2)

  const bump = (code, d) =>
    setCart((c) => {
      const n = Math.max(0, (c[code] || 0) + d)
      const next = { ...c, [code]: n }
      if (!n) delete next[code]
      return next
    })

  const approve = () => {
    const now = thTime()
    const done = [...approved, chain[approved.length]]
    setApproved(done)
    setTimes((t) => ({ ...t, approvals: [...t.approvals, now] }))
    if (done.length === chain.length) {
      setTimeout(
        () =>
          onDone({
            no: nextNo,
            date: new Date().toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit' }),
            dept,
            step: 4,
            need: '—',
            items: lines.map((l) => ({ name: l.name, code: l.code, qty: l.qty })),
            supplier: chosen.name,
            log: [times.created, times.created, now, now],
          }),
        700
      )
    }
  }

  return (
    <div>
      <ol className="flex flex-wrap gap-2 mb-4 text-xs">
        {STAGES.map((s, i) => (
          <li
            key={s}
            className={`px-3 py-1 rounded-full border ${
              i === stage ? 'bg-indigo-600 border-indigo-600 text-white' : i < stage ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            {i < stage && '✓ '}
            {s}
          </li>
        ))}
      </ol>

      {stage === 0 && (
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-4">
          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-800 text-white text-sm font-medium">📦 รายการสินค้า (ตัวอย่าง)</div>
            <ul>
              {prCatalog.map((c) => (
                <li key={c.code} className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-100 text-sm">
                  <span className="flex-1 min-w-0">
                    <span className="block truncate">{c.name}</span>
                    <span className="block text-xs text-slate-400 font-mono">
                      {c.code} · ราคากลาง {baht(c.price)} ฿/{c.unit}
                    </span>
                  </span>
                  {cart[c.code] ? (
                    <span className="flex items-center gap-1">
                      <button type="button" onClick={() => bump(c.code, -1)} className="w-7 h-7 grid place-items-center rounded border border-slate-200 hover:bg-slate-50">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-semibold">{cart[c.code]}</span>
                      <button type="button" onClick={() => bump(c.code, 1)} className="w-7 h-7 grid place-items-center rounded border border-slate-200 hover:bg-slate-50">
                        <Plus className="w-3 h-3" />
                      </button>
                    </span>
                  ) : (
                    <button type="button" onClick={() => bump(c.code, 1)} className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 text-white text-xs hover:bg-indigo-700">
                      <ShoppingCart className="w-3 h-3" /> เพิ่มลงตะกร้า
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm">
            <p className="font-semibold mb-2 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" /> ตะกร้าขอซื้อ ({lines.length})
            </p>
            {!lines.length && <p className="text-xs text-slate-400 mb-3">ยังไม่มีสินค้า กด “เพิ่มลงตะกร้า” ด้านซ้าย</p>}
            <ul className="space-y-1.5 mb-3 text-xs">
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.li key={l.code} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex justify-between gap-2">
                    <span className="truncate">
                      {l.name} × {l.qty}
                    </span>
                    <span className="shrink-0">{baht(l.price * l.qty)} ฿</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="flex justify-between border-t border-slate-100 pt-2 mb-3 font-semibold">
              <span>ราคากลางรวม</span>
              <span>{baht(base)} ฿</span>
            </div>
            <label className="block text-xs text-slate-500 mb-1">แผนกที่ขอซื้อ</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)} className="w-full mb-3 px-2 py-1.5 rounded-md border border-slate-200 bg-white text-sm">
              {prDepartments.slice(1).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <button
              type="button"
              disabled={!lines.length}
              onClick={() => {
                setTimes((t) => ({ ...t, created: thTime() }))
                setPick(null)
                setStage(1)
              }}
              className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-40"
            >
              สร้าง PR {nextNo} → เทียบราคา
            </button>
          </div>
        </div>
      )}

      {stage === 1 && (
        <div>
          <p className="text-xs text-slate-500 mb-3">
            จัดซื้อขอใบเสนอราคา 3 เจ้า สำหรับ {lines.length} รายการ (ราคากลางรวม {baht(base)} ฿) เลือก Supplier ที่จะใช้ทำ PO
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mb-4">
            {quotes.map((q) => {
              const on = pick === q.name
              const diff = Math.round(((q.total - base) / base) * 100)
              return (
                <button
                  key={q.name}
                  type="button"
                  onClick={() => setPick(q.name)}
                  className={`relative text-left rounded-xl border bg-white p-3 text-xs transition-all ${on ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  {q === cheapest && (
                    <span className="absolute -top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px]">
                      <Trophy className="w-3 h-3" /> ถูกที่สุด
                    </span>
                  )}
                  <p className="font-semibold text-sm mb-1">{q.name}</p>
                  <p className="text-lg font-bold">{baht(q.total)} ฿</p>
                  <p className={diff <= 0 ? 'text-emerald-600' : 'text-rose-500'}>
                    {diff > 0 ? '+' : ''}
                    {diff}% จากราคากลาง
                  </p>
                  <p className="text-slate-500 mt-1">
                    ส่งของ {q.lead} วัน · เครดิต {q.credit}
                  </p>
                  {on && <Check className="absolute bottom-2 right-2 w-4 h-4 text-indigo-600" />}
                </button>
              )
            })}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setStage(0)} className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm">
              ← แก้ตะกร้า
            </button>
            <button type="button" disabled={!pick} onClick={() => setStage(2)} className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-40">
              {pick ? `ร่าง PO กับ ${pick} → ส่งอนุมัติ` : 'เลือก Supplier ก่อน'}
            </button>
          </div>
        </div>
      )}

      {stage === 2 && chosen && (
        <div className="grid md:grid-cols-[1fr_1fr] gap-4">
          <div className="rounded-xl bg-white border border-slate-200 p-4 text-xs">
            <p className="font-semibold text-sm mb-1">ร่าง PO · {nextNo}</p>
            <p className="text-slate-500 mb-3">
              {dept} · {chosen.name}
            </p>
            <ul className="space-y-1 mb-3">
              {lines.map((l) => (
                <li key={l.code} className="flex justify-between gap-2">
                  <span className="truncate">
                    {l.name} × {l.qty}
                  </span>
                  <span>{baht(Math.round(l.price * l.qty * chosen.factor))} ฿</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-slate-100 pt-2 font-semibold text-sm">
              <span>ยอดรวม</span>
              <span>{baht(chosen.total)} ฿</span>
            </div>
            <p className="mt-2 text-slate-400">
              {chosen.total > prExecLimit
                ? `ยอดเกิน ${baht(prExecLimit)} ฿ ต้องอนุมัติ ${chain.length} ขั้น (ถึงผู้บริหาร)`
                : `ยอดไม่เกิน ${baht(prExecLimit)} ฿ อนุมัติ ${chain.length} ขั้น`}
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm">
            <p className="font-semibold mb-3">สายอนุมัติ</p>
            <ol className="space-y-2 mb-4">
              {chain.map((who, i) => {
                const done = i < approved.length
                const current = i === approved.length
                return (
                  <li key={who} className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] ${done ? 'bg-emerald-500 text-white' : current ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                      {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </span>
                    <span className={done ? 'text-emerald-700' : current ? 'font-medium' : 'text-slate-400'}>{who}</span>
                    <span className="ml-auto text-[11px] text-slate-400">{times.approvals[i] || (current ? 'รออนุมัติ' : '')}</span>
                  </li>
                )
              })}
            </ol>
            {approved.length < chain.length ? (
              <button type="button" onClick={approve} className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700">
                อนุมัติในฐานะ {chain[approved.length]}
              </button>
            ) : (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-center text-emerald-700 bg-emerald-50 rounded-lg py-2.5">
                ✅ อนุมัติครบ กำลังเปิดหน้าติดตามสถานะ…
              </motion.p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
