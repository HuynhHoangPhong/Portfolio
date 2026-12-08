import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="min-w-0 scroll-mt-6">
      <h2 id={`${id}-title`} className="section-heading mb-5 font-pixel text-[2.5rem] leading-none sm:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
