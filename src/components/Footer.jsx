import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border-soft">
      <div className="container-max py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 font-semibold text-ink-2 mb-2">
            <span className="w-7 h-7 rounded-md bg-ink-2 text-bg grid place-items-center font-mono text-xs -rotate-6">R</span>
            DEV REEM
          </Link>
          <p className="text-sm text-text-soft">{t('footer.tagline')}</p>
        </div>
        <div className="md:text-right max-w-md">
          <p className="text-sm text-text-soft mb-2">
            © {new Date().getFullYear()} DEV REEM · {t('footer.rights')}
          </p>
          <p className="text-xs text-text-muted leading-relaxed">{t('footer.privacy')}</p>
        </div>
      </div>
    </footer>
  )
}
