import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Factory, Scissors, Search, Package } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { steelProducts, steelSeed } from '../../data/gmDemos'

const shiftNow = () => (new Date().getHours() >= 8 && new Date().getHours() < 20 ? 'A' : 'B')

function Card({ active, dim, children, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: -6 }}
      animate={{ opacity: dim ? 0.35 : 1, scale: 1, y: 0 }}
      onClick={onClick}
      className={`rounded-lg border bg-white p-3 text-xs cursor-pointer transition-colors ${
        active ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {children}
    </motion.div>
  )
}

export function SteelTraceDemo() {
  const [data, setData] = useState(steelSeed)
  const [focus, setFocus] = useState(null)
  const [query, setQuery] = useState('')

  // A lot's lineage: its ancestors and descendants across Master → Baby → FG
  const lineage = useMemo(() => {
    if (!focus) return null
    const ids = new Set([focus])
    const fg = data.fgs.find((f) => f.id === focus)
    const babyId = fg ? fg.baby : data.babies.find((b) => b.id === focus)?.id
    const masterId = babyId ? data.babies.find((b) => b.id === babyId)?.master : focus
    if (babyId) ids.add(babyId)
    if (masterId) ids.add(masterId)
    data.babies.filter((b) => b.master === focus).forEach((b) => ids.add(b.id))
    data.fgs.filter((f) => ids.has(f.baby)).forEach((f) => ids.add(f.id))
    return ids
  }, [focus, data])

  const slit = (m) => {
    const n = data.babies.filter((b) => b.master === m.id).length
    if (n >= 6) return
    const width = '182 มม.'
    const kg = Math.round(m.kg / 6.7)
    const added = [1, 2].map((k) => ({ id: `${m.id}-B${n + k}`, master: m.id, width, kg }))
    setData((d) => ({
      ...d,
      babies: [...d.babies, ...added],
      masters: d.masters.map((x) => (x.id === m.id && n + 2 >= 6 ? { ...x, closed: true } : x)),
    }))
    setFocus(added[0].id)
  }

  const produce = (b) => {
    const seq = String(data.fgs.length + 1).padStart(4, '0')
    const fg = {
      id: `FG-2605-${seq}`,
      baby: b.id,
      product: steelProducts[data.fgs.length % steelProducts.length],
      pcs: 280 + Math.floor(Math.random() * 120),
      shift: shiftNow(),
      machine: `LINE-0${1 + (data.fgs.length % 3)}`,
    }
    setData((d) => ({ ...d, fgs: [...d.fgs, fg] }))
    setFocus(fg.id)
  }

  const search = (e) => {
    e.preventDefault()
    const q = query.trim().toUpperCase()
    const all = [...data.masters, ...data.babies, ...data.fgs]
    const hit = all.find((x) => x.id.includes(q))
    setFocus(hit ? hit.id : null)
  }

  const totalPcs = data.fgs.reduce((s, f) => s + f.pcs, 0)
  const isDim = (id) => lineage && !lineage.has(id)

  return (
    <DemoFrame
      url="steelwork/lot-trace"
      onReset={() => {
        setData(steelSeed)
        setFocus(null)
        setQuery('')
      }}
    >
      <h4 className="text-lg font-bold mb-1">🏭 ติดตามล็อตการผลิต Master → Baby → FG</h4>
      <p className="text-xs text-slate-500 mb-4">
        กด “สลิท” เพื่อแบ่งม้วน Master เป็น Baby, กด “ผลิต FG” เพื่อบันทึกยอดผลิต แล้วคลิกล็อตใดก็ได้เพื่อดูที่มาย้อนกลับ
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[
          ['Master Coil', data.masters.length],
          ['Baby Coil', data.babies.length],
          ['FG ล็อต', data.fgs.length],
          ['ผลิตรวม (เส้น)', totalPcs.toLocaleString()],
        ].map(([label, v]) => (
          <div key={label} className="rounded-lg bg-white border border-slate-200 px-3 py-2">
            <p className="text-[11px] text-slate-500">{label}</p>
            <motion.p key={v} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-lg font-bold">
              {v}
            </motion.p>
          </div>
        ))}
      </div>

      <form onSubmit={search} className="flex gap-2 mb-4">
        <label className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาล็อต เช่น B2 หรือ FG-2605-0001"
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </label>
        <button className="px-4 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700">ค้นหา</button>
        {focus && (
          <button type="button" onClick={() => setFocus(null)} className="px-3 rounded-lg border border-slate-200 text-sm bg-white">
            ล้าง
          </button>
        )}
      </form>

      <div className="grid md:grid-cols-3 gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
            <Factory className="w-3.5 h-3.5" /> 1 · Master Coil (วัตถุดิบ)
          </p>
          <div className="space-y-2">
            {data.masters.map((m) => (
              <Card key={m.id} active={focus === m.id} dim={isDim(m.id)} onClick={() => setFocus(m.id)}>
                <p className="font-mono font-semibold">{m.id}</p>
                <p className="text-slate-500">{m.spec}</p>
                <p className="text-slate-500 mb-2">{m.kg.toLocaleString()} กก.</p>
                {m.closed ? (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">สลิทหมดแล้ว</span>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      slit(m)
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-500 text-white hover:bg-amber-600"
                  >
                    <Scissors className="w-3 h-3" /> สลิท → Baby ×2
                  </button>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
            <Scissors className="w-3.5 h-3.5" /> 2 · Baby Coil (กึ่งสำเร็จรูป)
          </p>
          <div className="space-y-2 max-h-[360px] overflow-auto pr-1">
            <AnimatePresence>
              {data.babies.map((b) => (
                <Card key={b.id} active={focus === b.id} dim={isDim(b.id)} onClick={() => setFocus(b.id)}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold">{b.id}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        produce(b)
                      }}
                      className="shrink-0 px-2 py-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                    >
                      ผลิต FG
                    </button>
                  </div>
                  <p className="text-slate-500">
                    หน้ากว้าง {b.width} · {b.kg} กก.
                  </p>
                </Card>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
            <Package className="w-3.5 h-3.5" /> 3 · สินค้าสำเร็จรูป (FG)
          </p>
          <div className="space-y-2 max-h-[360px] overflow-auto pr-1">
            <AnimatePresence>
              {data.fgs.map((f) => (
                <Card key={f.id} active={focus === f.id} dim={isDim(f.id)} onClick={() => setFocus(f.id)}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-semibold">{f.id}</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">กะ {f.shift}</span>
                  </div>
                  <p className="text-slate-500">{f.product}</p>
                  <p className="text-slate-500">
                    {f.pcs} เส้น · {f.machine} · จาก {f.baby}
                  </p>
                </Card>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DemoFrame>
  )
}
