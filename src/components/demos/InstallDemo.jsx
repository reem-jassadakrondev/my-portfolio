import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Check, Zap } from 'lucide-react'
import { DemoFrame, thTime } from './DemoFrame'
import { installMaterials, installSeed, installSteps } from '../../data/gmDemos'

const empty = { code: '', customer: '', site: '' }

export function InstallDemo() {
  const [jobs, setJobs] = useState(installSeed)
  const [active, setActive] = useState(installSeed[0].code)
  const [form, setForm] = useState(empty)
  const [msg, setMsg] = useState(null)

  const job = jobs.find((j) => j.code === active)
  const update = (code, fn) => setJobs((js) => js.map((j) => (j.code === code ? fn(j) : j)))

  const create = (e) => {
    e.preventDefault()
    const code = form.code.trim().toUpperCase()
    if (!code || !form.customer.trim()) return setMsg({ ok: false, text: 'กรอกรหัสโครงการและชื่อลูกค้าก่อน' })
    // The real system refuses a project code that already exists
    if (jobs.some((j) => j.code === code)) return setMsg({ ok: false, text: `บันทึกไม่สำเร็จ รหัสโครงการ ${code} ซ้ำกับที่มีในระบบ` })
    const j = { code, customer: form.customer.trim(), site: form.site.trim() || 'หน้างาน (ตัวอย่าง)', step: 0, dn: null, fast: [] }
    setJobs((js) => [j, ...js])
    setActive(code)
    setForm(empty)
    setMsg({ ok: true, text: `เปิดสัญญา ${code} แล้ว` })
  }

  const advance = (j) => {
    update(j.code, (x) => ({
      ...x,
      step: x.step + 1,
      dn: x.step === 1 ? `DN-DEMO-0${520 + jobs.filter((y) => y.dn).length}` : x.dn,
      [`t${x.step}`]: thTime(),
    }))
    setMsg(null)
  }

  const fastOrder = (j, m) => {
    if (j.fast.includes(m)) return setMsg({ ok: false, text: `มีใบสั่งซื้อด่วน "${m}" ของ ${j.code} อยู่แล้ว ไม่สั่งซ้ำ` })
    update(j.code, (x) => ({ ...x, fast: [...x.fast, m] }))
    setMsg({ ok: true, text: `ส่งใบสั่งซื้อด่วน "${m}" ให้จัดซื้อแล้ว` })
  }

  return (
    <DemoFrame
      url="builder/projects"
      onReset={() => {
        setJobs(installSeed)
        setActive(installSeed[0].code)
        setForm(empty)
        setMsg(null)
      }}
    >
      <h4 className="text-lg font-bold mb-1">🏗️ งานติดตั้ง: เปิดสัญญา → วัสดุ → ใบส่งของ → ยืนยันหน้างาน → ปิดงาน</h4>
      <p className="text-xs text-slate-500 mb-4">ลองเปิดสัญญาด้วยรหัสที่มีอยู่แล้ว (เช่น PJ-DEMO-200) ระบบจะไม่ให้บันทึกซ้ำ แล้วเลือกโครงการเพื่อเดินงานทีละขั้น</p>

      <div className="grid md:grid-cols-[1fr_1.2fr] gap-4">
        <div className="space-y-3">
          <form onSubmit={create} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2 text-xs">
            <p className="font-semibold text-slate-700">เปิดสัญญาลูกหนี้ / โครงการใหม่</p>
            <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="รหัสโครงการ เช่น PJ-DEMO-202" className="w-full px-2 py-1.5 rounded-md border border-slate-200 font-mono" />
            <input value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="ลูกค้า / ผู้รับเหมา" className="w-full px-2 py-1.5 rounded-md border border-slate-200" />
            <input value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} placeholder="หน้างาน" className="w-full px-2 py-1.5 rounded-md border border-slate-200" />
            <button className="w-full px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">บันทึกสัญญา</button>
            <AnimatePresence mode="wait">
              {msg && (
                <motion.p key={msg.text} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className={`flex items-start gap-1 px-2 py-1 rounded ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}`}>
                  {!msg.ok && <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />}
                  {msg.text}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <div className="space-y-2 max-h-[260px] overflow-auto pr-1">
            {jobs.map((j) => (
              <button
                key={j.code}
                type="button"
                onClick={() => setActive(j.code)}
                className={`w-full text-left rounded-lg border bg-white p-3 text-xs ${active === j.code ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold">{j.code}</span>
                  <span className={`px-1.5 py-0.5 rounded ${j.step >= 4 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {j.step >= 4 ? 'ปิดงานแล้ว' : `ขั้น ${j.step + 1}/4`}
                  </span>
                </div>
                <p className="text-slate-500 truncate">
                  {j.customer} · {j.site}
                </p>
                <div className="flex gap-1 mt-2">
                  {installSteps.map((s, i) => (
                    <span key={s} className={`h-1.5 flex-1 rounded-full ${i < j.step ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {job && (
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs">
            <p className="font-mono font-semibold text-sm">{job.code}</p>
            <p className="text-slate-500 mb-3">
              {job.customer} · {job.site}
            </p>

            <ol className="space-y-2 mb-4">
              {installSteps.map((s, i) => {
                const done = i < job.step
                const current = i === job.step
                return (
                  <li key={s} className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] ${done ? 'bg-emerald-500 text-white' : current ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                      {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </span>
                    <span className={done ? 'text-emerald-700' : current ? 'font-medium' : 'text-slate-400'}>
                      {s}
                      {i === 1 && job.dn && <span className="ml-1 font-mono text-slate-500">· {job.dn}</span>}
                    </span>
                    <span className="ml-auto text-[11px] text-slate-400">{job[`t${i}`] || ''}</span>
                  </li>
                )
              })}
            </ol>

            {job.step < 4 ? (
              <button type="button" onClick={() => advance(job)} className="w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700">
                {installSteps[job.step]} →
              </button>
            ) : (
              <p className="text-center text-emerald-700 bg-emerald-50 rounded-lg py-2">✅ ปิดงานติดตั้งเรียบร้อย</p>
            )}

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="font-semibold text-slate-600 mb-2 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" /> ของขาดหน้างาน? สั่งซื้อด่วน
              </p>
              <div className="flex flex-wrap gap-1.5">
                {installMaterials.map((m) => (
                  <button
                    key={m}
                    type="button"
                    disabled={job.step >= 4}
                    onClick={() => fastOrder(job, m)}
                    className={`px-2 py-1 rounded-md border disabled:opacity-40 ${job.fast.includes(m) ? 'bg-amber-50 border-amber-200 text-amber-700' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    {job.fast.includes(m) ? '✓ ' : '+ '}
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoFrame>
  )
}
