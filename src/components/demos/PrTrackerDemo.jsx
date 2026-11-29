import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, UploadCloud, Loader2, Search } from 'lucide-react'
import { DemoFrame, thTime } from './DemoFrame'
import { PrCreatePanel } from './PrCreatePanel'
import { prActions, prDepartments, prSeed, prSteps } from '../../data/gmDemos'

const badgeStyle = (step) =>
  step >= 6
    ? 'bg-emerald-100 text-emerald-700'
    : step === 5
      ? 'bg-indigo-100 text-indigo-700'
      : 'bg-amber-100 text-amber-800'

const seed = () =>
  prSeed.map((pr) => ({
    ...pr,
    log: prSteps.slice(0, pr.step).map(() => '19 พ.ค. 13:52'),
  }))

export function PrTrackerDemo() {
  const [prs, setPrs] = useState(seed)
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState('ทั้งหมด')
  const [selected, setSelected] = useState(prSeed[0].no)
  const [busy, setBusy] = useState(false)
  const [mode, setMode] = useState('create')
  const [round, setRound] = useState(0)

  const list = useMemo(
    () =>
      prs.filter(
        (p) => p.no.toLowerCase().includes(query.trim().toLowerCase()) && (dept === 'ทั้งหมด' || p.dept === dept)
      ),
    [prs, query, dept]
  )
  const pr = prs.find((p) => p.no === selected)

  const advance = () => {
    if (!pr || pr.step >= 6 || busy) return
    const apply = () =>
      setPrs((all) =>
        all.map((p) =>
          p.no === pr.no
            ? {
                ...p,
                step: p.step + 1,
                log: [...p.log, thTime()],
                po: p.po || (p.step + 1 >= 5 ? `PO-DEMO-0${270 + Math.floor(Math.random() * 20)}` : undefined),
              }
            : p
        )
      )
    // Posting to the ERP takes a moment in the real system — show it
    if (pr.step === 4) {
      setBusy(true)
      setTimeout(() => {
        apply()
        setBusy(false)
      }, 1100)
    } else apply()
  }

  const reset = () => {
    setPrs(seed())
    setSelected(prSeed[0].no)
    setQuery('')
    setDept('ทั้งหมด')
    setMode('create')
    setRound((r) => r + 1)
  }

  const nextNo = `PR-D6905/0${32 + prs.length - prSeed.length}`
  const created = (newPr) => {
    setPrs((all) => [newPr, ...all])
    setSelected(newPr.no)
    setQuery('')
    setDept('ทั้งหมด')
    setMode('track')
    setRound((r) => r + 1)
  }

  return (
    <DemoFrame url="pr-tracking" onReset={reset}>
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          ['create', '🛒 สร้างใบขอซื้อ (PR → PO)'],
          ['track', '📄 ติดตามสถานะใบ PR'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border ${mode === id ? 'bg-slate-800 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'create' ? (
        <>
          <p className="text-xs text-slate-500 mb-3">เลือกสินค้าลงตะกร้า ให้จัดซื้อเทียบราคา 3 Supplier แล้วส่งอนุมัติตามวงเงิน เมื่ออนุมัติครบ ใบจะไปต่อที่หน้าติดตามสถานะเพื่อส่งเข้า ERP</p>
          <PrCreatePanel key={round} nextNo={nextNo} onDone={created} />
        </>
      ) : (
      <>
      <p className="text-xs text-slate-500 mb-4">ตรวจสอบความคืบหน้าของใบขอซื้อ แยกตามแผนก — คลิกรายการเพื่อดูรายละเอียดและกดดำเนินการขั้นถัดไป</p>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <label className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาเลขที่ PR เช่น 027"
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </label>
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm"
        >
          {prDepartments.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-4">
        {/* list */}
        <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-800 text-white text-sm font-medium flex items-center justify-between">
            📅 พฤษภาคม (ตัวอย่าง)
            <span className="px-2 py-0.5 rounded-full bg-white/15 text-xs">{list.length} รายการ</span>
          </div>
          <ul>
            {list.map((p) => (
              <li key={p.no}>
                <button
                  type="button"
                  onClick={() => setSelected(p.no)}
                  className={`w-full grid grid-cols-[1fr_auto_auto] items-center gap-3 px-4 py-3 text-left text-sm border-b border-slate-100 transition-colors ${
                    p.no === selected ? 'bg-indigo-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block font-semibold truncate">{p.no}</span>
                    <span className="block text-xs text-slate-500 truncate">
                      {p.date} · {p.dept}
                    </span>
                  </span>
                  <motion.span
                    key={p.step}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${badgeStyle(p.step)}`}
                  >
                    {prSteps[p.step - 1]} ({p.step}/6)
                  </motion.span>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-4 py-8 text-center text-sm text-slate-400">ไม่พบรายการ</li>}
          </ul>
        </div>

        {/* detail */}
        {pr && (
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium mb-2 ${badgeStyle(pr.step)}`}>
              {prSteps[pr.step - 1]}
            </span>
            <p className="font-bold">{pr.items[0].name}{pr.items.length > 1 && ` +${pr.items.length - 1} รายการ`}</p>
            <p className="text-xs text-slate-400 font-mono mb-3">{pr.no}</p>

            <div className="flex items-center justify-between text-xs mb-1">
              <span>ขั้นตอนที่ {pr.step}/6</span>
              <span className="font-semibold">{Math.round((pr.step / 6) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-4">
              <motion.div
                className="h-full bg-emerald-500 rounded-full"
                animate={{ width: `${(pr.step / 6) * 100}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="rounded-lg border border-slate-200 p-2">
                <span className="block text-slate-400">Supplier</span>
                {pr.supplier}
              </div>
              <div className={`rounded-lg border p-2 ${pr.po ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-200'}`}>
                <span className="block text-slate-400">เลข PO (ERP)</span>
                {pr.po || '—'}
              </div>
            </div>

            <ol className="space-y-2 mb-4">
              {prSteps.map((label, i) => {
                const done = i < pr.step
                const current = i === pr.step
                return (
                  <li key={label} className="flex items-center gap-3 text-sm">
                    <span
                      className={`w-6 h-6 shrink-0 rounded-full grid place-items-center text-[11px] ${
                        done ? 'bg-emerald-500 text-white' : current ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </span>
                    <span className={done ? 'text-emerald-700' : current ? 'font-medium' : 'text-slate-400'}>{label}</span>
                    <span className="ml-auto text-[11px] text-slate-400">{pr.log[i] || ''}</span>
                  </li>
                )
              })}
            </ol>

            {pr.step < 6 ? (
              <button
                type="button"
                onClick={advance}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-70 transition-colors"
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> กำลังส่งเข้า ERP…
                  </>
                ) : pr.step === 4 ? (
                  <>
                    <UploadCloud className="w-4 h-4" /> ส่งเข้า ERP
                  </>
                ) : (
                  <>{prActions[pr.step]} →</>
                )}
              </button>
            ) : (
              <AnimatePresence>
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-emerald-700 bg-emerald-50 rounded-lg py-2.5"
                >
                  ✅ รับสินค้าครบ ปิดใบ PR เรียบร้อย
                </motion.p>
              </AnimatePresence>
            )}
          </div>
        )}
      </div>
      </>
      )}
    </DemoFrame>
  )
}
