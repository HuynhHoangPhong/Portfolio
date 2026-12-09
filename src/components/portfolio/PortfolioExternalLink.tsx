import type { ReactNode } from 'react'

export function PortfolioExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="project-link gap-2" href={href} target="_blank" rel="noreferrer">
      <span className="shrink-0" aria-hidden="true">↗</span>
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
