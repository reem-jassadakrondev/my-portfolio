import { useState } from 'react'
import { Check, Copy, KeyRound } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

function CopyValue({ value }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value)
        setDone(true)
        setTimeout(() => setDone(false), 1500)
      }}
      className="inline-flex items-center gap-1 font-mono text-ink hover:text-accent"
    >
      {value}
      {done ? <Check className="w-3 h-3 text-line-green" /> : <Copy className="w-3 h-3 opacity-50" />}
    </button>
  )
}

// Demo credentials for a live demo: optional email/password login plus owner PIN.
export function DemoAccess({ project, className = '' }) {
  const { t } = useLanguage()
  const login = project.demoLogin?.email && project.demoLogin?.password ? project.demoLogin : null
  if (!login && !project.demoPin) return null

  return (
    <div className={`inline-flex flex-col gap-1 px-3 py-2 rounded-lg bg-bg-soft border border-dashed border-border text-xs font-medium text-text-soft ${className}`}>
      {login && (
        <>
          <span className="flex items-center gap-2 text-ink">
            <KeyRound className="w-3.5 h-3.5 text-accent" />
            {t('work.loginLabel')}
          </span>
          <span>
            {t('work.loginEmail')}: <CopyValue value={login.email} />
          </span>
          <span>
            {t('work.loginPassword')}: <CopyValue value={login.password} />
          </span>
        </>
      )}
      {project.demoPin && (
        <span className="flex items-center gap-2">
          {!login && <KeyRound className="w-3.5 h-3.5 text-accent" />}
          {t('work.pinLabel')}: <span className="font-mono text-ink">{project.demoPin}</span>
        </span>
      )}
    </div>
  )
}
