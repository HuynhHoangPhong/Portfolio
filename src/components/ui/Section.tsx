import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="portfolio-section pixel-frame min-w-0 scroll-mt-6">
      <h2 id={`${id}-title`} className="portfolio-section-title pixel-frame font-pixel">
        {title}
      </h2>
      {children}
    </section>
  )
}
