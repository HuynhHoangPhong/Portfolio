const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'research', label: 'Research' },
]

interface SiteHeaderProps {
  isRaining: boolean
  onToggleRain: () => void
}

export function SiteHeader({ isRaining, onToggleRain }: SiteHeaderProps) {
  return (
    <header className="border-b-[5px] border-[#62809b] bg-[#0b1b28]">
      <nav aria-label="Portfolio" className="page-width flex items-center gap-2 py-2 sm:gap-3">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="pixel-frame nav-button inline-flex min-h-11 flex-1 items-center justify-center px-2 font-pixel text-xl sm:min-w-28 sm:flex-none sm:px-4 sm:text-2xl">
            <span className="nav-button-label">{label}</span>
            <span className="nav-fire" aria-hidden="true" />
          </a>
        ))}
        <button
          className="pixel-frame nav-button weather-toggle ml-auto inline-grid size-11 shrink-0 place-items-center"
          type="button"
          aria-label="Rain"
          aria-pressed={isRaining}
          onClick={onToggleRain}
        >
          <span className="weather-symbol relative size-6" aria-hidden="true">
            <span className="weather-cloud" />
            {isRaining && <span className="weather-icon-rain" />}
          </span>
        </button>
      </nav>
    </header>
  )
}
