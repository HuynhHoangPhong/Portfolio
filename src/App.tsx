import { useState } from 'react'
import { SiteHeader } from './components/layout/SiteHeader'
import { Hero } from './components/portfolio/Hero'
import { ProjectsSection } from './components/portfolio/ProjectsSection'
import { ResearchSection } from './components/portfolio/ResearchSection'
import { SkillsSection } from './components/portfolio/SkillsSection'
import { projects, research, skillGroups } from './data/portfolio'

export default function App() {
  const [isRaining, setIsRaining] = useState(false)

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader isRaining={isRaining} onToggleRain={() => setIsRaining((raining) => !raining)} />
      <main id="main-content" className="page-width pb-12">
        <Hero isRaining={isRaining} />
        <div className="relative mt-5 lg:-mt-12">
          <ProjectsSection projects={projects} />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-9">
          <SkillsSection groups={skillGroups} />
          <div className="border-t-2 border-frame pt-6 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
            <ResearchSection title={research.title} />
          </div>
        </div>
      </main>
    </>
  )
}
