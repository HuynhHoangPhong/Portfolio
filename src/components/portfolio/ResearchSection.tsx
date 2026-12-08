import { Section } from '../ui/Section'

export function ResearchSection({ title }: { title: string }) {
  return (
    <Section id="research" title="Research">
      <p className="flex items-start gap-3 text-xl leading-tight sm:text-2xl">
        <span className="paper-icon shrink-0" aria-hidden="true" />
        {title}
      </p>
    </Section>
  )
}
