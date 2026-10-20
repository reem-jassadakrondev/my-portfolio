import { useLanguage } from '../hooks/useLanguage'

export function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="flex items-center gap-0.5 bg-bg-soft border border-border-soft rounded-full p-0.5 font-mono text-xs">
      {['th', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-2.5 py-1 rounded-full uppercase transition-all ${
            lang === code ? 'bg-bg-tint text-ink-2 shadow-soft' : 'text-text-muted hover:text-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
