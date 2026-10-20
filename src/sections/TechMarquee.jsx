import { useLanguage } from '../hooks/useLanguage'

// Endless strip of tools between Hero and Work; pauses on hover
export function TechMarquee() {
  const { t } = useLanguage()
  const items = t('about.tech')

  return (
    <div className="relative border-y border-border-soft bg-bg-tint/60 py-4 overflow-hidden group mask-fade-x">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((name) => (
              <li key={`${copy}-${name}`} className="flex items-center gap-6 px-3 text-sm text-text-soft whitespace-nowrap">
                <span className="hover:text-accent transition-colors">{name}</span>
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
