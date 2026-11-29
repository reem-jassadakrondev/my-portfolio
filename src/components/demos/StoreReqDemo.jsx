import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Send } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { storeItems, storeSeed } from '../../data/gmDemos'

const STEPS = ['draft', 'pending', 'approved', 'packing', 'issued']
const STATUS = {
  draft: { label: 'ร่าง', cls: 'bg-slate-100 text-slate-600' },
  pending: { label: 'รออนุมัติ', cls: 'bg-amber-100 text-amber-700' },
  approved: { label: 'อนุมัติแล้ว', cls: 'bg-sky-100 text-sky-700' },
  packing: { label: 'กำลังจัดของ', cls: 'bg-indigo-100 text-indigo-700' },
  issued: { label: 'จ่ายแล้ว', cls: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: 'ไม่อนุมัติ', cls: 'bg-rose-100 text-rose-700' },
}
const NEXT = {
  draft: ['pending', 'ส่งขออนุมัติ'],
  pending: ['approved', 'อนุมัติ (หัวหน้า)'],
  approved: ['packing', 'สโตร์เริ่มจัดของ'],
  packing: ['issued', 'จ่ายของ + ส่งเข้า ERP'],
}

const item = (code) => storeItems.find((i) => i.code === code)
const initStock = () => Object.fromEntries(storeItems.map((i) => [i.code, i.stock]))

export function StoreReqDemo() {
  const [reqs, setReqs] = useState(storeSeed)
  const [stock, setStock] = useState(initStock)
  const [cart, setCart] = useState({})
  const [msg, setMsg] = useState(null)

  const bump = (code, d) =>
    setCart((c) => {
      const n = Math.max(0, Math.min(stock[code], (c[code] || 0) + d))
      const next = { ...c, [code]: n }
      if (!n) delete next[code]
      return next
    })

  const create = () => {
    const lines = Object.entries(cart)
    if (!lines.length) return
    const no = `SR-DEMO-${String(418 + reqs.length - storeSeed.length).padStart(4, '0')}`
    setReqs((r) => [{ no, dept: 'ฝ่ายของคุณ', lines, status: 'draft' }, ...r])
    setCart({})
    setMsg(`สร้างใบเบิก ${no} แล้ว กด "ส่งขออนุมัติ" ต่อได้เลย`)
  }

  const advance = (r) => {
    const [to] = NEXT[r.status]
    if (to === 'issued') {
      const short = r.lines.find(([code, qty]) => stock[code] < qty)
      if (short) return setMsg(`สต็อก ${item(short[0]).name} ไม่พอ จ่ายไม่ได้`)
      setStock((s) => {
        const n = { ...s }
        r.lines.forEach(([code, qty]) => (n[code] -= qty))
        return n
      })
      const erp = `IS-DEMO-${String(880 + reqs.filter((x) => x.erp).length).padStart(4, '0')}`
      setReqs((rs) => rs.map((x) => (x.no === r.no ? { ...x, status: to, erp } : x)))
      return setMsg(`จ่ายของ ${r.no} แล้ว ตัดสต็อกและสร้างเอกสาร ERP ${erp}`)
    }
    setReqs((rs) => rs.map((x) => (x.no === r.no ? { ...x, status: to } : x)))
    setMsg(null)
  }

  const reject = (r) => setReqs((rs) => rs.map((x) => (x.no === r.no ? { ...x, status: 'rejected' } : x)))

  return (
    <DemoFrame
      url="store/requisitions"
      onReset={() => {
        setReqs(storeSeed)
        setStock(initStock())
        setCart({})
        setMsg(null)
      }}
    >
      <h4 className="text-lg font-bold mb-1">🧾 เบิกสินค้า: ร่าง → รออนุมัติ → อนุมัติ → จัดของ → จ่ายแล้ว</h4>
      <p className="text-xs text-slate-500 mb-4">เลือกของที่จะเบิก สร้างใบเบิก แล้วกดปุ่มในแต่ละใบเพื่อเดินสถานะ ตอนจ่ายของ ระบบจะตัดสต็อกและส่งเอกสารเข้า ERP</p>

      <div className="grid md:grid-cols-[1fr_1.3fr] gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <p className="font-semibold text-slate-700 mb-2">รายการในสโตร์</p>
          <ul className="space-y-2 mb-3">
            {storeItems.map((i) => (
              <li key={i.code} className="flex items-center gap-2">
                <span className="flex-1 min-w-0">
                  {i.name}
                  <span className="block text-slate-400">
                    คงเหลือ{' '}
                    <motion.b key={stock[i.code]} initial={{ color: '#4f46e5' }} animate={{ color: '#64748b' }}>
                      {stock[i.code]}
                    </motion.b>{' '}
                    {i.unit}
                  </span>
                </span>
                <button type="button" onClick={() => bump(i.code, -1)} className="w-6 h-6 grid place-items-center rounded border border-slate-200 hover:bg-slate-50">
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center font-semibold">{cart[i.code] || 0}</span>
                <button type="button" onClick={() => bump(i.code, 1)} className="w-6 h-6 grid place-items-center rounded border border-slate-200 hover:bg-slate-50">
                  <Plus className="w-3 h-3" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={create}
            disabled={!Object.keys(cart).length}
            className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <Send className="w-3 h-3" /> สร้างใบเบิก
          </button>
          {msg && <p className="mt-2 px-2 py-1 rounded bg-slate-50 text-slate-600">{msg}</p>}
        </div>

        <div className="space-y-2 max-h-[360px] overflow-auto pr-1">
          <AnimatePresence initial={false}>
            {reqs.map((r) => {
              const idx = STEPS.indexOf(r.status)
              return (
                <motion.div key={r.no} layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono font-semibold">{r.no}</span>
                    <span className={`px-1.5 py-0.5 rounded ${STATUS[r.status].cls}`}>{STATUS[r.status].label}</span>
                  </div>
                  <p className="text-slate-500 mb-2">
                    {r.dept} · {r.lines.map(([c, q]) => `${item(c).name} ×${q}`).join(', ')}
                  </p>
                  {r.status !== 'rejected' && (
                    <div className="flex gap-1 mb-2">
                      {STEPS.map((s, i) => (
                        <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= idx ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    {NEXT[r.status] && (
                      <button type="button" onClick={() => advance(r)} className="px-2.5 py-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                        {NEXT[r.status][1]}
                      </button>
                    )}
                    {r.status === 'pending' && (
                      <button type="button" onClick={() => reject(r)} className="px-2.5 py-1 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50">
                        ไม่อนุมัติ
                      </button>
                    )}
                    {r.erp && <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono">ERP ✓ {r.erp}</span>}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </DemoFrame>
  )
}
