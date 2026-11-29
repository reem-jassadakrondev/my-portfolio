import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { leaveSeed, leaveTypes } from '../../data/gmDemos'

const STATUS = {
  pending: { label: 'รออนุมัติ', cls: 'bg-amber-100 text-amber-700' },
  approved: { label: 'อนุมัติแล้ว', cls: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: 'ไม่อนุมัติ', cls: 'bg-rose-100 text-rose-700' },
}
const typeName = (id) => (id === 'ot' ? 'ขอ OT' : leaveTypes.find((t) => t.id === id).name)
const unit = (id) => (id === 'ot' ? 'ชม.' : 'วัน')
const ME = 'คุณ (ฝ่ายบัญชี)'

export function LeaveOtDemo() {
  const [reqs, setReqs] = useState(leaveSeed)
  const [form, setForm] = useState({ type: 'vac', amount: 1, date: '' })
  const [msg, setMsg] = useState(null)

  // My balance = yearly right minus my approved + pending leave of that type
  const used = (id) => reqs.filter((r) => r.who === ME && r.type === id && r.status !== 'rejected').reduce((n, r) => n + r.amount, 0)
  const otMonth = reqs.filter((r) => r.type === 'ot' && r.status === 'approved').reduce((n, r) => n + r.amount, 0)

  const submit = (e) => {
    e.preventDefault()
    const amount = Number(form.amount)
    if (!amount || amount < 0) return
    if (form.type !== 'ot') {
      const left = leaveTypes.find((t) => t.id === form.type).right - used(form.type)
      if (amount > left) return setMsg({ ok: false, text: `สิทธิ์${typeName(form.type)}เหลือ ${left} วัน ยื่นไม่ได้` })
    }
    const no = `LV-DEMO-${String(234 + reqs.length - leaveSeed.length).padStart(4, '0')}`
    setReqs((r) => [{ no, who: ME, type: form.type, amount, date: form.date.trim() || 'พรุ่งนี้', status: 'pending' }, ...r])
    setMsg({ ok: true, text: `ส่งคำขอ ${no} ให้หัวหน้าแล้ว ดูได้ที่กล่องอนุมัติด้านขวา` })
  }

  const decide = (no, status) => setReqs((rs) => rs.map((r) => (r.no === no ? { ...r, status } : r)))
  const pending = reqs.filter((r) => r.status === 'pending')

  return (
    <DemoFrame
      url="hr/leave-ot"
      onReset={() => {
        setReqs(leaveSeed)
        setMsg(null)
      }}
    >
      <h4 className="text-lg font-bold mb-1">🗓️ ลางาน & OT: ยื่นคำขอ → หัวหน้าอนุมัติ → ตัดสิทธิ์อัตโนมัติ</h4>
      <p className="text-xs text-slate-500 mb-4">ยื่นลาในฝั่งพนักงาน แล้วสลับไปเป็นหัวหน้ากดอนุมัติด้านขวา สิทธิ์วันลาคงเหลือจะคำนวณให้เอง</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {leaveTypes.map((t) => (
          <div key={t.id} className="rounded-lg bg-white border border-slate-200 px-3 py-2">
            <p className="text-[11px] text-slate-500">{t.name} คงเหลือ</p>
            <motion.p key={used(t.id)} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-lg font-bold">
              {t.right - used(t.id)} <span className="text-xs font-normal text-slate-400">/ {t.right} วัน</span>
            </motion.p>
          </div>
        ))}
        <div className="rounded-lg bg-white border border-slate-200 px-3 py-2">
          <p className="text-[11px] text-slate-500">OT อนุมัติเดือนนี้</p>
          <motion.p key={otMonth} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-lg font-bold">
            {otMonth} <span className="text-xs font-normal text-slate-400">ชม.</span>
          </motion.p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <form onSubmit={submit} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2 text-xs">
            <p className="font-semibold text-slate-700">ฝั่งพนักงาน · ยื่นคำขอ</p>
            <div className="flex gap-2">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="flex-1 px-2 py-1.5 rounded-md border border-slate-200 bg-white">
                {leaveTypes.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
                <option value="ot">ขอ OT</option>
              </select>
              <input type="number" min="1" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-16 px-2 py-1.5 rounded-md border border-slate-200" />
              <span className="self-center text-slate-500">{unit(form.type)}</span>
            </div>
            <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="วันที่ เช่น 20 ธ.ค." className="w-full px-2 py-1.5 rounded-md border border-slate-200" />
            <button className="w-full px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">ส่งคำขอ</button>
            {msg && <p className={`px-2 py-1 rounded ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}`}>{msg.text}</p>}
          </form>

          <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
            <p className="font-semibold text-slate-700 mb-2">ประวัติคำขอทั้งหมด</p>
            <ul className="space-y-1.5 max-h-[160px] overflow-auto">
              {reqs.map((r) => (
                <li key={r.no} className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    <span className="font-mono">{r.no}</span> · {typeName(r.type)} {r.amount} {unit(r.type)}
                  </span>
                  <span className={`shrink-0 px-1.5 py-0.5 rounded ${STATUS[r.status].cls}`}>{STATUS[r.status].label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
          <p className="font-semibold text-slate-700 mb-2">ฝั่งหัวหน้า · รออนุมัติ ({pending.length})</p>
          {!pending.length && <p className="text-slate-400">ไม่มีคำขอค้าง</p>}
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {pending.map((r) => (
                <motion.div key={r.no} layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }} className="rounded-md border border-slate-200 p-2.5">
                  <p className="font-medium">{r.who}</p>
                  <p className="text-slate-500 mb-2">
                    {typeName(r.type)} {r.amount} {unit(r.type)} · {r.date}
                  </p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => decide(r.no, 'approved')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">
                      <Check className="w-3 h-3" /> อนุมัติ
                    </button>
                    <button type="button" onClick={() => decide(r.no, 'rejected')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50">
                      <X className="w-3 h-3" /> ไม่อนุมัติ
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DemoFrame>
  )
}
