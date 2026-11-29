import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Plus, Wrench } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { maintAssets, maintSeed, maintTechs } from '../../data/gmDemos'

const STATUS = {
  draft: { label: 'รอดำเนินการ', cls: 'bg-slate-100 text-slate-600' },
  pending: { label: 'รออนุมัติ', cls: 'bg-amber-100 text-amber-700' },
  approved: { label: 'อนุมัติแล้ว · รอช่างรับงาน', cls: 'bg-sky-100 text-sky-700' },
  repair: { label: 'กำลังซ่อม', cls: 'bg-indigo-100 text-indigo-700' },
  done: { label: 'เสร็จสิ้น', cls: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: 'ไม่อนุมัติ', cls: 'bg-rose-100 text-rose-700' },
}

const now = () => new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
const assetName = (code) => maintAssets.find((a) => a.code === code)?.name ?? code

export function MaintenanceDemo() {
  const [jobs, setJobs] = useState(maintSeed)
  const [active, setActive] = useState(maintSeed[0].no)
  const [form, setForm] = useState({ asset: maintAssets[0].code, symptom: '', urgent: false })
  const [tech, setTech] = useState(maintTechs[0])
  const [cause, setCause] = useState('')

  const job = jobs.find((j) => j.no === active)

  const move = (no, status, step, extra = {}) =>
    setJobs((js) => js.map((j) => (j.no === no ? { ...j, status, ...extra, log: [...j.log, [step, now()]] } : j)))

  const create = (e) => {
    e.preventDefault()
    if (!form.symptom.trim()) return
    const no = `MR-DEMO-${String(143 + jobs.length - maintSeed.length).padStart(4, '0')}`
    const j = { no, ...form, symptom: form.symptom.trim(), dept: 'ฝ่ายของคุณ', status: 'draft', tech: null, log: [['แจ้งซ่อม', now()]] }
    setJobs((js) => [j, ...js])
    setActive(no)
    setForm((f) => ({ ...f, symptom: '', urgent: false }))
  }

  const counts = Object.fromEntries(Object.keys(STATUS).map((k) => [k, jobs.filter((j) => j.status === k).length]))

  return (
    <DemoFrame
      url="maintenance/requests"
      onReset={() => {
        setJobs(maintSeed)
        setActive(maintSeed[0].no)
        setCause('')
      }}
    >
      <h4 className="text-lg font-bold mb-1">🔧 แจ้งซ่อม → อนุมัติ → ช่างซ่อม → ปิดงาน</h4>
      <p className="text-xs text-slate-500 mb-4">ลองแจ้งซ่อมใหม่ แล้วกดปุ่มตามขั้นตอนในใบงานด้านขวา ทุกขั้นบันทึกเวลาไว้ในประวัติ</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[
          ['รออนุมัติ', counts.pending + counts.draft],
          ['รอช่างรับงาน', counts.approved],
          ['กำลังซ่อม', counts.repair],
          ['เสร็จสิ้น', counts.done],
        ].map(([label, v]) => (
          <div key={label} className="rounded-lg bg-white border border-slate-200 px-3 py-2">
            <p className="text-[11px] text-slate-500">{label}</p>
            <motion.p key={v} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-lg font-bold">
              {v}
            </motion.p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-[1fr_1.1fr] gap-4">
        <div className="space-y-3">
          <form onSubmit={create} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2 text-xs">
            <p className="font-semibold text-slate-700">แจ้งซ่อมใหม่</p>
            <select
              value={form.asset}
              onChange={(e) => setForm({ ...form, asset: e.target.value })}
              className="w-full px-2 py-1.5 rounded-md border border-slate-200 bg-white"
            >
              {maintAssets.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.code} · {a.name}
                </option>
              ))}
            </select>
            <input
              value={form.symptom}
              onChange={(e) => setForm({ ...form, symptom: e.target.value })}
              placeholder="อาการเสีย เช่น เปิดไม่ติด มีเสียงดัง"
              className="w-full px-2 py-1.5 rounded-md border border-slate-200"
            />
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-slate-600">
                <input type="checkbox" checked={form.urgent} onChange={(e) => setForm({ ...form, urgent: e.target.checked })} />
                ด่วน
              </label>
              <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                <Plus className="w-3 h-3" /> บันทึก
              </button>
            </div>
          </form>

          <div className="space-y-2 max-h-[300px] overflow-auto pr-1">
            <AnimatePresence initial={false}>
              {jobs.map((j) => (
                <motion.button
                  layout
                  key={j.no}
                  type="button"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setActive(j.no)}
                  className={`w-full text-left rounded-lg border bg-white p-3 text-xs transition-colors ${
                    active === j.no ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold">{j.no}</span>
                    <span className={`px-1.5 py-0.5 rounded ${STATUS[j.status].cls}`}>{STATUS[j.status].label}</span>
                  </div>
                  <p className="text-slate-600 mt-1 flex items-center gap-1">
                    {j.urgent && <AlertTriangle className="w-3 h-3 text-rose-500" />}
                    {assetName(j.asset)}
                  </p>
                  <p className="text-slate-500 truncate">{j.symptom}</p>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {job && (
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <p className="font-mono font-semibold text-sm">{job.no}</p>
                <p className="text-slate-500">
                  {job.asset} · {assetName(job.asset)} · แจ้งโดย {job.dept}
                </p>
              </div>
              <span className={`shrink-0 px-2 py-0.5 rounded ${STATUS[job.status].cls}`}>{STATUS[job.status].label}</span>
            </div>
            <p className="mb-1"><span className="text-slate-500">อาการ:</span> {job.symptom}</p>
            {job.tech && <p className="mb-1"><span className="text-slate-500">ช่าง:</span> {job.tech}</p>}
            {job.cause && <p className="mb-1"><span className="text-slate-500">สาเหตุ / การแก้ไข:</span> {job.cause}</p>}

            <div className="flex flex-wrap gap-2 my-3">
              {job.status === 'draft' && (
                <button type="button" onClick={() => move(job.no, 'pending', 'ส่งอนุมัติ')} className="px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                  ส่งอนุมัติ
                </button>
              )}
              {job.status === 'pending' && (
                <>
                  <button type="button" onClick={() => move(job.no, 'approved', 'หัวหน้าอนุมัติ')} className="px-3 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">
                    อนุมัติ (หัวหน้า)
                  </button>
                  <button type="button" onClick={() => move(job.no, 'rejected', 'ไม่อนุมัติ')} className="px-3 py-1.5 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50">
                    ไม่อนุมัติ
                  </button>
                </>
              )}
              {job.status === 'approved' && (
                <>
                  <select value={tech} onChange={(e) => setTech(e.target.value)} className="px-2 py-1.5 rounded-md border border-slate-200 bg-white">
                    {maintTechs.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <button type="button" onClick={() => move(job.no, 'repair', `ช่างรับงาน + เริ่มซ่อม (${tech})`, { tech })} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                    <Wrench className="w-3 h-3" /> รับงาน & เริ่มซ่อม
                  </button>
                </>
              )}
              {job.status === 'repair' && (
                <>
                  <input value={cause} onChange={(e) => setCause(e.target.value)} placeholder="สาเหตุ / สิ่งที่แก้ไข" className="flex-1 min-w-[140px] px-2 py-1.5 rounded-md border border-slate-200" />
                  <button
                    type="button"
                    onClick={() => {
                      move(job.no, 'done', 'ปิดงาน', { cause: cause.trim() || 'ซ่อมเรียบร้อย' })
                      setCause('')
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="w-3 h-3" /> ปิดงาน
                  </button>
                </>
              )}
              {(job.status === 'done' || job.status === 'rejected') && (
                <button type="button" onClick={() => move(job.no, job.status === 'done' ? 'repair' : 'pending', 'เปิดงานใหม่')} className="px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
                  เปิดงานใหม่
                </button>
              )}
            </div>

            <p className="font-semibold text-slate-600 mb-2">ประวัติ</p>
            <ol className="relative border-l border-slate-200 ml-1 space-y-2">
              {job.log.map(([step, time], i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="ml-3">
                  <span className="absolute -left-[5px] mt-1 w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span className="font-medium">{step}</span> <span className="text-slate-400">· {time}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </DemoFrame>
  )
}
