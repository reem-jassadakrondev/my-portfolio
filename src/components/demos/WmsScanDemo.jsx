import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ClipboardCheck, PackageMinus, PackagePlus, ScanLine, Warehouse } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { wmsLocations, wmsSeed, wmsSkus } from '../../data/gmDemos'

const MODES = [
  { id: 'in', label: 'รับเข้า', icon: PackagePlus },
  { id: 'put', label: 'จัดเก็บ', icon: Warehouse },
  { id: 'out', label: 'จ่ายออก', icon: PackageMinus },
  { id: 'count', label: 'ตรวจนับ', icon: ClipboardCheck },
]

const STATUS = {
  receive: { label: 'รอจัดเก็บ', cls: 'bg-amber-100 text-amber-700' },
  stock: { label: 'ในคลัง', cls: 'bg-emerald-100 text-emerald-700' },
  out: { label: 'จ่ายออกแล้ว', cls: 'bg-slate-100 text-slate-500' },
}

const skuOf = (code) => wmsSkus.find((s) => s.sku === code)

export function WmsScanDemo() {
  const [tags, setTags] = useState(wmsSeed)
  const [mode, setMode] = useState('put')
  const [scan, setScan] = useState('')
  const [loc, setLoc] = useState(wmsLocations[3])
  const [newSku, setNewSku] = useState(wmsSkus[0].sku)
  const [counted, setCounted] = useState([])
  const [msg, setMsg] = useState(null)

  const say = (ok, text) => setMsg({ ok, text })

  const doScan = (raw) => {
    const id = raw.trim().toUpperCase()
    const tag = tags.find((t) => t.tag === id)
    if (!tag) return say(false, `ไม่พบแท็ก ${id || '-'}`)
    const update = (patch) => setTags((ts) => ts.map((t) => (t.tag === id ? { ...t, ...patch } : t)))

    if (mode === 'put') {
      if (tag.status !== 'receive') return say(false, `${id} ไม่ได้อยู่ในสถานะรอจัดเก็บ`)
      update({ status: 'stock', loc })
      say(true, `เก็บ ${id} เข้าตำแหน่ง ${loc} แล้ว`)
    } else if (mode === 'out') {
      if (tag.status !== 'stock') return say(false, `${id} ไม่อยู่ในคลัง จ่ายออกไม่ได้`)
      update({ status: 'out' })
      say(true, `จ่ายออก ${id} · ${skuOf(tag.sku).name} ${tag.qty} ${skuOf(tag.sku).unit}`)
    } else if (mode === 'count') {
      if (tag.status !== 'stock') return say(false, `${id} ไม่ได้อยู่ในคลังตามระบบ`)
      if (counted.includes(id)) return say(false, `${id} นับไปแล้ว`)
      setCounted((c) => [...c, id])
      say(true, `นับ ${id} ที่ ${tag.loc} ✓`)
    }
    setScan('')
  }

  const receive = () => {
    const tag = `TG-DEMO-${String(tags.length + 1).padStart(4, '0')}`
    const t = { tag, sku: newSku, lot: `L2611-${String(tags.length).padStart(2, '0')}`, qty: 20 + Math.floor(Math.random() * 40), loc: null, status: 'receive' }
    setTags((ts) => [...ts, t])
    say(true, `พิมพ์แท็ก ${tag} แล้ว → ไปที่ "จัดเก็บ" แล้วสแกนแท็กนี้`)
  }

  const inStock = tags.filter((t) => t.status === 'stock')
  const summary = wmsSkus.map((s) => ({
    ...s,
    qty: inStock.filter((t) => t.sku === s.sku).reduce((n, t) => n + t.qty, 0),
  }))

  return (
    <DemoFrame
      url="wms/scan"
      onReset={() => {
        setTags(wmsSeed)
        setCounted([])
        setMsg(null)
        setScan('')
      }}
    >
      <h4 className="text-lg font-bold mb-1">📦 คลังสินค้าด้วยบาร์โค้ด: รับเข้า → จัดเก็บ → จ่ายออก → ตรวจนับ</h4>
      <p className="text-xs text-slate-500 mb-4">เลือกโหมด แล้วพิมพ์รหัสแท็กหรือกด “สแกน” ที่แท็กด้านล่าง (ในงานจริงใช้เครื่องสแกนหรือกล้องมือถือ)</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {MODES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setMode(id)
              setMsg(null)
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs border ${
              mode === id ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-3 mb-3 text-xs">
        {mode === 'in' ? (
          <div className="flex flex-wrap items-center gap-2">
            <select value={newSku} onChange={(e) => setNewSku(e.target.value)} className="flex-1 min-w-[180px] px-2 py-1.5 rounded-md border border-slate-200 bg-white">
              {wmsSkus.map((s) => (
                <option key={s.sku} value={s.sku}>
                  {s.sku} · {s.name}
                </option>
              ))}
            </select>
            <button type="button" onClick={receive} className="px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
              รับเข้า + พิมพ์แท็ก
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              doScan(scan)
            }}
            className="flex flex-wrap items-center gap-2"
          >
            <label className="flex-1 min-w-[180px] flex items-center gap-2 px-2 py-1.5 rounded-md border border-slate-200">
              <ScanLine className="w-4 h-4 text-slate-400" />
              <input value={scan} onChange={(e) => setScan(e.target.value)} placeholder="สแกน / พิมพ์รหัสแท็ก เช่น TG-DEMO-0004" className="flex-1 outline-none bg-transparent" />
            </label>
            {mode === 'put' && (
              <select value={loc} onChange={(e) => setLoc(e.target.value)} className="px-2 py-1.5 rounded-md border border-slate-200 bg-white">
                {wmsLocations.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            )}
            <button className="px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">ยืนยัน</button>
          </form>
        )}
        {mode === 'count' && (
          <p className="mt-2 text-slate-500">
            นับแล้ว {counted.length} / {inStock.length} แท็ก
            {counted.length === inStock.length && inStock.length > 0 && <span className="ml-2 text-emerald-600 font-medium">ยอดตรงกับระบบ ✓</span>}
          </p>
        )}
        <AnimatePresence mode="wait">
          {msg && (
            <motion.p
              key={msg.text}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-2 px-2 py-1 rounded ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}`}
            >
              {msg.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-3">
        <div className="rounded-lg border border-slate-200 bg-white overflow-auto max-h-[300px]">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-500 sticky top-0">
              <tr>
                <th className="text-left px-2 py-1.5">แท็ก</th>
                <th className="text-left px-2 py-1.5">สินค้า / ล็อต</th>
                <th className="text-left px-2 py-1.5">ตำแหน่ง</th>
                <th className="px-2 py-1.5" />
              </tr>
            </thead>
            <tbody>
              {tags.map((t) => (
                <tr key={t.tag} className={`border-t border-slate-100 ${counted.includes(t.tag) && mode === 'count' ? 'bg-emerald-50' : ''}`}>
                  <td className="px-2 py-1.5 font-mono">{t.tag}</td>
                  <td className="px-2 py-1.5">
                    {skuOf(t.sku).name}
                    <span className="block text-slate-400">
                      {t.lot} · {t.qty} {skuOf(t.sku).unit}
                    </span>
                  </td>
                  <td className="px-2 py-1.5">
                    <span className={`px-1.5 py-0.5 rounded ${STATUS[t.status].cls}`}>{t.status === 'stock' ? t.loc : STATUS[t.status].label}</span>
                  </td>
                  <td className="px-2 py-1.5 text-right">
                    {mode !== 'in' && t.status !== 'out' && (
                      <button type="button" onClick={() => doScan(t.tag)} className="px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-50">
                        สแกน
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <p className="font-semibold text-slate-600 mb-2">ยอดคงคลังตามสินค้า</p>
          <ul className="space-y-2">
            {summary.map((s) => (
              <li key={s.sku} className="flex items-center justify-between gap-2">
                <span>
                  {s.name}
                  <span className="block font-mono text-slate-400">{s.sku}</span>
                </span>
                <motion.span key={s.qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-bold text-sm">
                  {s.qty} <span className="font-normal text-slate-500">{s.unit}</span>
                </motion.span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DemoFrame>
  )
}
