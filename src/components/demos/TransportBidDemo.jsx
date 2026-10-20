import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MapPin, Star, Truck, Upload } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { carriers, transportJob, transportPhases } from '../../data/gmDemos'

const price = () => 16500 + Math.round(Math.random() * 60) * 100

export function TransportBidDemo() {
  const [phase, setPhase] = useState(0)
  const [bids, setBids] = useState([])
  const [winner, setWinner] = useState(null)
  const [progress, setProgress] = useState(0)
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => clearTimers, [])

  const openBidding = () => {
    setPhase(1)
    carriers.forEach((c, i) => {
      timers.current.push(
        setTimeout(() => setBids((b) => [...b, { ...c, price: price(), eta: `${7 + i}:${i % 2 ? '30' : '00'}` }]), 700 * (i + 1))
      )
    })
  }

  const choose = (bid) => {
    setWinner(bid)
    setPhase(2)
  }

  const depart = () => {
    setPhase(3)
    setProgress(0)
    let p = 0
    const tick = () => {
      p += 10
      setProgress(p)
      if (p < 100) timers.current.push(setTimeout(tick, 220))
    }
    tick()
  }

  const reset = () => {
    clearTimers()
    setPhase(0)
    setBids([])
    setWinner(null)
    setProgress(0)
  }

  const sorted = [...bids].sort((a, b) => a.price - b.price)
  const lowest = sorted[0]?.price
  const highest = sorted[sorted.length - 1]?.price
  const allIn = bids.length === carriers.length

  return (
    <DemoFrame url="transport/jobs/TJ-DEMO-118" onReset={reset}>
      <h4 className="text-lg font-bold mb-1">🚚 จัดหาผู้ขนส่งและติดตามงาน</h4>
      <p className="text-xs text-slate-500 mb-4">เปิดรับราคา → ผู้ขนส่งเสนอราคา → เลือก → ติดตามจนส่งสำเร็จ</p>

      {/* phase stepper */}
      <ol className="flex items-center gap-1 mb-5 overflow-x-auto">
        {transportPhases.map((label, i) => (
          <li key={label} className="flex items-center gap-1 shrink-0">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                i < phase || phase === 4 ? 'bg-emerald-500 text-white' : i === phase ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {(i < phase || phase === 4) && <Check className="w-3 h-3" />}
              {label}
            </span>
            {i < transportPhases.length - 1 && <span className="w-4 h-px bg-slate-300" />}
          </li>
        ))}
      </ol>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-4">
        {/* job card */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm">
          <p className="font-mono text-xs text-slate-400 mb-1">{transportJob.no}</p>
          <p className="flex items-start gap-2 mb-1">
            <MapPin className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> {transportJob.from}
          </p>
          <p className="flex items-start gap-2 mb-3">
            <MapPin className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> {transportJob.to}
          </p>
          <dl className="grid grid-cols-[72px_1fr] gap-y-1 text-xs mb-4">
            <dt className="text-slate-400">ประเภทรถ</dt>
            <dd>{transportJob.truck}</dd>
            <dt className="text-slate-400">สินค้า</dt>
            <dd>{transportJob.load}</dd>
            <dt className="text-slate-400">เวลารับ</dt>
            <dd>{transportJob.when}</dd>
          </dl>

          {phase === 0 && (
            <button type="button" onClick={openBidding} className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">
              เปิดรับราคาจากผู้ขนส่ง
            </button>
          )}
          {phase >= 2 && winner && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs">
              <p className="text-emerald-700 font-semibold">ผู้ขนส่งที่เลือก: {winner.name}</p>
              <p className="text-emerald-700">
                ฿{winner.price.toLocaleString()} · ประหยัด ฿{(highest - winner.price).toLocaleString()} เทียบราคาสูงสุด
              </p>
            </div>
          )}
          {phase === 2 && (
            <button type="button" onClick={depart} className="w-full mt-3 py-2.5 rounded-lg bg-amber-500 text-white font-medium hover:bg-amber-600">
              รถออกเดินทาง
            </button>
          )}
          {phase === 3 && (
            <div className="mt-3">
              <div className="relative h-8 rounded-lg bg-slate-100 overflow-hidden">
                <motion.div className="absolute inset-y-0 left-0 bg-amber-200" animate={{ width: `${progress}%` }} />
                <motion.span className="absolute top-1.5" animate={{ left: `calc(${progress}% - ${progress ? 22 : 0}px)` }}>
                  <Truck className="w-5 h-5 text-amber-700" />
                </motion.span>
              </div>
              {progress >= 100 && (
                <button
                  type="button"
                  onClick={() => setPhase(4)}
                  className="w-full mt-3 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
                >
                  <Upload className="w-4 h-4" /> แนบรูปส่งของ (POD) + ปิดงาน
                </button>
              )}
            </div>
          )}
          {phase === 4 && <p className="mt-3 text-center text-emerald-700 bg-emerald-50 rounded-lg py-2.5">✅ ส่งสำเร็จ แนบ POD แล้ว</p>}
        </div>

        {/* bids */}
        <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-800 text-white text-sm font-medium flex items-center justify-between">
            ราคาที่เสนอ
            <span className="text-xs text-white/70">
              {bids.length}/{carriers.length} ราย
            </span>
          </div>
          {phase === 0 && <p className="px-4 py-10 text-center text-sm text-slate-400">ยังไม่เปิดรับราคา</p>}
          <ul>
            <AnimatePresence>
              {sorted.map((b) => (
                <motion.li
                  key={b.name}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`grid grid-cols-[1fr_auto_auto] items-center gap-3 px-4 py-3 border-b border-slate-100 text-sm ${
                    winner?.name === b.name ? 'bg-emerald-50' : ''
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block font-medium truncate">{b.name}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {b.rating} · ถึง {b.eta} น.
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold tabular-nums">฿{b.price.toLocaleString()}</span>
                    {allIn && b.price === lowest && <span className="text-[10px] text-emerald-600 font-medium">ต่ำสุด</span>}
                  </span>
                  {phase === 1 && allIn ? (
                    <button type="button" onClick={() => choose(b)} className="px-3 py-1 rounded-md bg-indigo-600 text-white text-xs hover:bg-indigo-700">
                      เลือก
                    </button>
                  ) : (
                    <span className="w-12" />
                  )}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {phase === 1 && !allIn && <p className="px-4 py-3 text-xs text-slate-400 animate-pulse">กำลังรอผู้ขนส่งเสนอราคา…</p>}
        </div>
      </div>
    </DemoFrame>
  )
}
