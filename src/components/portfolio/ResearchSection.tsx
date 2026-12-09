import { Section } from '../ui/Section'
import type { Research } from '../../data/portfolio'
import { PortfolioExternalLink } from './PortfolioExternalLink'

export function ResearchSection({ entries }: { entries: readonly Research[] }) {
  return (
    <Section id="research" title="Research">
      <ul className="research-rows">
        {entries.map(({ id, title, description, url }) => (
          <li key={id} className="flex items-start gap-3 text-xl leading-tight sm:text-2xl">
            <span className="paper-icon shrink-0" aria-hidden="true" />
            <div className="min-w-0 break-words">
              {url ? <PortfolioExternalLink href={url}>{title}</PortfolioExternalLink> : <span className="research-title">{title}</span>}
              {description && <p className="mt-1 text-muted">{description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
