import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Image, MessageSquare, Send, Stamp } from 'lucide-react'
import { DemoFrame } from './DemoFrame'
import { lineGroups } from '../../data/gmDemos'

const templates = {
  text: '📢 แจ้งปิดระบบชั่วคราวเพื่ออัปเดต วันเสาร์ 22:00–23:00 น.',
  approval: 'ขออนุมัติ PO-DEMO-0266 · ฿48,500 · บจก. อุปกรณ์ไฟฟ้าสมมติ',
}

const nowTime = () => new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })

export function LineNotifyDemo() {
  const [type, setType] = useState('approval')
  const [text, setText] = useState(templates.approval)
  const [picked, setPicked] = useState(['MG'])
  const [chat, setChat] = useState([])

  const toggle = (code) => setPicked((p) => (p.includes(code) ? p.filter((c) => c !== code) : [...p, code]))

  const pickType = (t) => {
    setType(t)
    setText(templates[t])
  }

  const send = () => {
    if (!picked.length || !text.trim()) return
    const time = nowTime()
    const msgs = picked.map((code) => ({
      id: `${Date.now()}-${code}`,
      group: lineGroups.find((g) => g.code === code),
      text,
      type,
      time,
      status: 'pending',
    }))
    setChat((c) => [...msgs, ...c].slice(0, 8))
  }

  const decide = (id, status) => setChat((c) => c.map((m) => (m.id === id ? { ...m, status } : m)))

  return (
    <DemoFrame
      url="notification/line"
      onReset={() => {
        setChat([])
        setPicked(['MG'])
        pickType('approval')
      }}
    >
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
        {/* sender form — mirrors the real "ส่งแจ้งเตือน LINE" page */}
        <div className="rounded-xl bg-white border border-slate-200 p-4">
          <h4 className="flex items-center gap-2 text-lg font-bold mb-4">
            <span className="w-7 h-7 rounded-full bg-[#06C755] text-white grid place-items-center">
              <MessageSquare className="w-4 h-4" />
            </span>
            ส่งแจ้งเตือน LINE
          </h4>

          <p className="text-xs font-medium mb-1.5">ประเภทการส่ง</p>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              ['approval', 'ขออนุมัติ', Stamp],
              ['text', 'ข้อความ', Image],
            ].map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => pickType(key)}
                className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border text-sm ${
                  type === key ? 'border-[#06C755] text-[#06C755] bg-emerald-50' : 'border-slate-200 text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>

          <p className="text-xs font-medium mb-1.5">ข้อความ</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-slate-200 p-2.5 text-sm mb-3 resize-none outline-none focus:border-[#06C755]"
          />

          <p className="text-xs font-medium mb-1.5">
            กลุ่ม LINE <span className="text-slate-400">— เลือกได้มากกว่า 1 กลุ่ม</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {lineGroups.map((g) => {
              const on = picked.includes(g.code)
              return (
                <button
                  key={g.code}
                  type="button"
                  onClick={() => toggle(g.code)}
                  className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all ${
                    on ? 'border-[#06C755] bg-emerald-50 -translate-y-0.5 shadow-sm' : 'border-slate-200'
                  }`}
                >
                  <span className="w-7 h-7 shrink-0 rounded-full text-white text-[10px] font-bold grid place-items-center" style={{ background: g.color }}>
                    {g.code}
                  </span>
                  <span className="text-xs leading-tight">{g.name}</span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">{picked.length} กลุ่มที่เลือก</span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={send}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#06C755] text-white font-medium hover:brightness-95"
            >
              <Send className="w-4 h-4" /> ส่งแจ้งเตือน
            </motion.button>
          </div>
        </div>

        {/* phone mock */}
        <div className="mx-auto w-full max-w-[300px] rounded-[28px] border-[6px] border-slate-800 bg-[#8CABD9] overflow-hidden h-[460px] flex flex-col">
          <div className="bg-slate-800 text-white text-xs px-4 py-2 flex items-center justify-between">
            <span>LINE</span>
            <span>{nowTime()}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {chat.length === 0 && <p className="text-center text-xs text-white/80 mt-16">กด “ส่งแจ้งเตือน” แล้วข้อความจะเด้งมาที่นี่</p>}
            <AnimatePresence initial={false}>
              {chat.map((m) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: -16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="flex gap-2"
                >
                  <span className="w-7 h-7 shrink-0 rounded-full bg-white text-[9px] font-bold grid place-items-center text-slate-700">BOT</span>
                  <div className="min-w-0">
                    <p className="text-[10px] text-white/90 mb-0.5">→ {m.group.name}</p>
                    <div className="rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs text-slate-800 shadow-sm">
                      {m.type === 'approval' && <p className="font-semibold text-[#06C755] mb-1">📝 คำขออนุมัติ</p>}
                      <p>{m.text}</p>
                      {m.type === 'approval' &&
                        (m.status === 'pending' ? (
                          <div className="grid grid-cols-2 gap-1.5 mt-2">
                            <button type="button" onClick={() => decide(m.id, 'approved')} className="py-1 rounded-md bg-[#06C755] text-white">
                              อนุมัติ
                            </button>
                            <button type="button" onClick={() => decide(m.id, 'rejected')} className="py-1 rounded-md bg-slate-200">
                              ไม่อนุมัติ
                            </button>
                          </div>
                        ) : (
                          <motion.p
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`mt-2 text-center rounded-md py-1 font-medium ${
                              m.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'
                            }`}
                          >
                            {m.status === 'approved' ? '✅ อนุมัติแล้ว · บันทึกเข้าระบบ' : '❌ ไม่อนุมัติ · แจ้งผู้ขอแล้ว'}
                          </motion.p>
                        ))}
                    </div>
                    <p className="text-[9px] text-white/80 mt-0.5">{m.time}</p>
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
