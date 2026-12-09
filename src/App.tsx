import { useEffect, useState } from 'react'
import { SiteHeader } from './components/layout/SiteHeader'
import { Hero } from './components/portfolio/Hero'
import { ProjectsSection } from './components/portfolio/ProjectsSection'
import { ResearchSection } from './components/portfolio/ResearchSection'
import { SkillsSection } from './components/portfolio/SkillsSection'
import { previewKey, readLocalPreview } from './data/local-preview'

export default function App() {
  const [isRaining, setIsRaining] = useState(false)
  const [content, setContent] = useState(readLocalPreview)

  useEffect(() => {
    if (!import.meta.env.DEV) return
    function sync(event: StorageEvent) {
      if (event.key === previewKey || event.key === null) setContent(readLocalPreview())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader isRaining={isRaining} onToggleRain={() => setIsRaining((raining) => !raining)} />
      <main id="main-content" className="page-width pb-12">
        <Hero isRaining={isRaining} />
        <div className="relative mt-5 lg:-mt-12">
          <ProjectsSection projects={content.projects} />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-9">
          <SkillsSection groups={content.skillGroups} />
          <ResearchSection entries={content.research} />
        </div>
      </main>
    </>
  )
}
