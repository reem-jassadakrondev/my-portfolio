import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Minus, Plus, Ship } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { exportCustomers, exportSkus, exportTerms } from '../../data/gmDemos'

const usd = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
const initQty = { 'EX-DEMO-101': 120, 'EX-DEMO-102': 80 }

// One set of order data drives both documents, so PI and CI can't disagree.
export function ExportDocsDemo() {
  const [cust, setCust] = useState(0)
  const [term, setTerm] = useState('tt30')
  const [qty, setQty] = useState(initQty)
  const [doc, setDoc] = useState('pi')
  const [ci, setCi] = useState(null)

  const customer = exportCustomers[cust]
  const t = exportTerms.find((x) => x.id === term)
  const lines = exportSkus.filter((s) => qty[s.code]).map((s) => ({ ...s, qty: qty[s.code], amount: s.price * qty[s.code] }))
  const total = lines.reduce((n, l) => n + l.amount, 0)
  const kg = lines.reduce((n, l) => n + l.kg * l.qty, 0)
  const locked = !!ci

  const bump = (code, d) => !locked && setQty((q) => ({ ...q, [code]: Math.max(0, (q[code] || 0) + d * 10) }))

  const issueCi = () => {
    setCi({ no: 'CI-DEMO-0089', bl: 'BL-DEMO-55021', container: `${Math.max(1, Math.ceil(kg / 18000))} × 20' GP`, vessel: 'MV DEMO STAR V.118' })
    setDoc('ci')
  }

  return (
    <DemoFrame
      url="export/invoices"
      onReset={() => {
        setCust(0)
        setTerm('tt30')
        setQty(initQty)
        setDoc('pi')
        setCi(null)
      }}
    >
      <h4 className="text-lg font-bold mb-1">🚢 เอกสารส่งออก: Proforma Invoice → Commercial Invoice + Packing List</h4>
      <p className="text-xs text-slate-500 mb-4">ปรับลูกค้า เงื่อนไขชำระเงิน และจำนวนสินค้า เอกสารด้านขวาจะคำนวณให้ทันที พอลูกค้ายืนยัน ออก Commercial Invoice จากข้อมูลชุดเดียวกัน</p>

      <div className="grid md:grid-cols-[1fr_1.25fr] gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-3">
          <div>
            <label className="block text-slate-500 mb-1">ลูกค้าต่างประเทศ</label>
            <select disabled={locked} value={cust} onChange={(e) => setCust(Number(e.target.value))} className="w-full px-2 py-1.5 rounded-md border border-slate-200 bg-white disabled:bg-slate-50">
              {exportCustomers.map((c, i) => (
                <option key={c.name} value={i}>
                  {c.name} · {c.country}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-slate-500 mb-1">เงื่อนไขชำระเงิน</label>
            <select disabled={locked} value={term} onChange={(e) => setTerm(e.target.value)} className="w-full px-2 py-1.5 rounded-md border border-slate-200 bg-white disabled:bg-slate-50">
              {exportTerms.map((x) => (
                <option key={x.id} value={x.id}>{x.label}</option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-slate-500 mb-1">SKU ส่งออก (ปรับทีละ 10)</p>
            <ul className="space-y-1.5">
              {exportSkus.map((s) => (
                <li key={s.code} className="flex items-center gap-2">
                  <span className="flex-1 min-w-0">
                    <span className="block truncate">{s.name}</span>
                    <span className="block font-mono text-slate-400">
                      {s.code} · {usd(s.price)}
                    </span>
                  </span>
                  <button type="button" disabled={locked} onClick={() => bump(s.code, -1)} className="w-6 h-6 grid place-items-center rounded border border-slate-200 disabled:opacity-40">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-9 text-center font-semibold">{qty[s.code] || 0}</span>
                  <button type="button" disabled={locked} onClick={() => bump(s.code, 1)} className="w-6 h-6 grid place-items-center rounded border border-slate-200 disabled:opacity-40">
                    <Plus className="w-3 h-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {!ci ? (
            <button type="button" disabled={!lines.length} onClick={issueCi} className="w-full inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-40">
              <Ship className="w-3.5 h-3.5" /> ลูกค้ายืนยัน → ออก Commercial Invoice
            </button>
          ) : (
            <p className="px-2 py-1.5 rounded bg-emerald-50 text-emerald-700">✅ ออก {ci.no} แล้ว ข้อมูลล็อกตาม PI เพื่อไม่ให้เอกสารไม่ตรงกัน</p>
          )}
        </div>

        <div>
          <div className="flex gap-2 mb-2">
            {[
              ['pi', 'Proforma Invoice'],
              ['ci', 'Commercial Invoice'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                disabled={id === 'ci' && !ci}
                onClick={() => setDoc(id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs border disabled:opacity-40 ${doc === id ? 'bg-slate-800 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-600'}`}
              >
                <FileText className="w-3 h-3" /> {label}
              </button>
            ))}
          </div>

          <motion.div key={doc} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border border-slate-300 bg-white p-4 text-[11px] font-mono shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm font-bold font-sans">{doc === 'pi' ? 'PROFORMA INVOICE' : 'COMMERCIAL INVOICE'}</p>
                <p className="text-slate-500">No. {doc === 'pi' ? 'PI-DEMO-0092' : ci.no}</p>
              </div>
              <p className="text-right text-slate-500">
                Seller: Demo Exporter Co., Ltd.
                <br />
                Bangkok, Thailand
              </p>
            </div>
            <p className="mb-2">
              Buyer: {customer.name}, {customer.country}
              <br />
              Port of discharge: {customer.port}
            </p>
            <table className="w-full mb-2">
              <thead className="border-y border-slate-200 text-slate-500">
                <tr>
                  <th className="text-left py-1">Item</th>
                  <th className="text-right">Qty</th>
                  <th className="text-right">Unit</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.code} className="border-b border-slate-100">
                    <td className="py-1 pr-2 font-sans">{l.name}</td>
                    <td className="text-right pl-2">{l.qty}</td>
                    <td className="text-right pl-2">{usd(l.price)}</td>
                    <td className="text-right pl-2 whitespace-nowrap">{usd(l.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between font-bold text-xs mb-2">
              <span>TOTAL (FOB Bangkok)</span>
              <motion.span key={total} initial={{ color: '#4f46e5' }} animate={{ color: '#0f172a' }}>
                {usd(total)}
              </motion.span>
            </div>
            {doc === 'pi' ? (
              <p className="text-slate-500">
                Payment: {t.label}
                {t.deposit > 0 && t.deposit < 1 && <> · Deposit due {usd(total * t.deposit)}</>}
              </p>
            ) : (
              <div className="border-t border-slate-200 pt-2 text-slate-600">
                <p className="font-bold font-sans mb-1">Packing list / Shipping</p>
                <p>Gross weight: {kg.toLocaleString()} kg · Packages: {lines.reduce((n, l) => n + l.qty, 0)}</p>
                <p>Container: {ci.container} · B/L: {ci.bl}</p>
                <p>Vessel: {ci.vessel}</p>
              </div>
            )}
          </motion.div>
          <p className="mt-2 text-[11px] text-slate-400">ในระบบจริงกด Export เป็น PDF ส่งให้ลูกค้าได้ทันที</p>
        </div>
      </div>
    </DemoFrame>
  )
}
