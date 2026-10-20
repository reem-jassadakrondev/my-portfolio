import { RotateCcw } from 'lucide-react'

// Light "browser" frame for the interactive re-creations. Matches the real
// system's light Bootstrap look rather than the dark marketing mocks.
export function DemoFrame({ url, onReset, children }) {
  return (
    <div className="rounded-2xl border border-border bg-white shadow-paper overflow-hidden text-slate-800 font-sans">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-200 bg-slate-50">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 min-w-0 truncate font-mono text-[11px] text-slate-400">demo.internal/{url}</span>
        <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-medium">ข้อมูลจำลอง</span>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] text-slate-500 hover:bg-slate-200"
          >
            <RotateCcw className="w-3 h-3" />
            รีเซ็ต
          </button>
        )}
      </div>
      <div className="p-4 md:p-6 bg-slate-50/60">{children}</div>
    </div>
  )
}

export const thTime = () =>
  new Date().toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
