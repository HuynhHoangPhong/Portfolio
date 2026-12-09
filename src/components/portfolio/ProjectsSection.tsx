import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../data/portfolio'
import { Section } from '../ui/Section'
import { PixelFire } from '../ui/PixelFire'
import { PortfolioExternalLink } from './PortfolioExternalLink'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="pixel-frame fire-trigger grid min-w-0 gap-4 p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:p-5">
      <PixelFire />
      <div className="pixel-frame project-thumbnail">
        {project.image && <img src={project.image.src} alt={project.image.alt} loading="lazy" />}
      </div>
      <div className="min-w-0">
        <h3 className="font-pixel text-[1.75rem] leading-tight">{project.title}</h3>
        <p className="mt-2 text-xl leading-tight text-muted">{project.description}</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          {project.repositoryUrl && <a className="project-link" href={project.repositoryUrl}>GitHub</a>}
          {project.demoUrl && <PortfolioExternalLink href={project.demoUrl}>Demo</PortfolioExternalLink>}
        </div>
      </div>
    </article>
  )
}

function slide(track: HTMLDivElement, direction: number) {
  const [first, second] = Array.from(track.children) as HTMLElement[]
  const max = track.scrollWidth - track.clientWidth
  if (!first || !second || max < 2) return
  const step = second.offsetLeft - first.offsetLeft
  const left = direction > 0 && track.scrollLeft >= max - 2 ? 0 :
    direction < 0 && track.scrollLeft <= 2 ? max :
      (Math.round(track.scrollLeft / step) + direction) * step
  track.scrollTo({ left })
}

export function ProjectsSection({ projects }: { projects: readonly Project[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [pagination, setPagination] = useState({ count: 0, page: 0 })
  const [autoAllowed, setAutoAllowed] = useState(false)
  const canSlide = pagination.count > 1

  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)')
    const sync = () => setAutoAllowed(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const element = track.current
    if (!element) return
    const measure = () => {
      const [first, second] = Array.from(element.children) as HTMLElement[]
      const max = Math.max(0, element.scrollWidth - element.clientWidth)
      const step = second && first ? second.offsetLeft - first.offsetLeft : 0
      const count = !projects.length ? 0 : step && max > 2 ? Math.round(max / step) + 1 : 1
      const page = step ? Math.max(0, Math.min(count - 1, Math.round(element.scrollLeft / step))) : 0
      setPagination((current) => current.count === count && current.page === page ? current : { count, page })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    element.addEventListener('scroll', measure, { passive: true })
    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', measure)
    }
  }, [projects.length])

  useEffect(() => {
    if (paused || projects.length < 3 || !autoAllowed) return
    const timer = window.setInterval(() => {
      const element = track.current
      if (element && !document.hidden && !element.parentElement?.matches(':hover, :focus-within')) slide(element, 1)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused, projects.length, autoAllowed])

  function move(direction: number) {
    if (track.current) slide(track.current, direction)
  }

  return (
    <Section id="projects" title="Projects">
        <div className="projects-carousel" data-count={projects.length}>
          <button type="button" className="pixel-frame project-arrow" aria-label="Previous project" aria-controls="projects-track"
            disabled={!canSlide} onClick={() => move(-1)}>‹</button>
          <div className="projects-track" id="projects-track" ref={track}>
            {projects.length ? projects.map((project) => <ProjectCard key={project.id} project={project} />) :
              <p className="projects-empty text-xl text-muted">No projects published yet.</p>}
          </div>
          <button type="button" className="pixel-frame project-arrow" aria-label="Next project" aria-controls="projects-track"
            disabled={!canSlide} onClick={() => move(1)}>›</button>
          <div className="project-pagination" role="group" aria-label="Project navigation">
            <div className="project-pagination-controls">
              <button type="button" className="pixel-frame project-arrow" aria-label="Previous project page"
                disabled={!canSlide} onClick={() => move(-1)}><span className="project-control-icon" data-icon="previous" aria-hidden="true" /></button>
              <button type="button" className="pixel-frame project-arrow"
                aria-label={paused ? 'Resume automatic slides' : 'Pause automatic slides'}
                disabled={!autoAllowed || projects.length < 3} onClick={() => setPaused(!paused)}>
                <span className="project-control-icon" data-icon={paused ? 'play' : 'pause'} aria-hidden="true" />
              </button>
              <button type="button" className="pixel-frame project-arrow" aria-label="Next project page"
                disabled={!canSlide} onClick={() => move(1)}><span className="project-control-icon" data-icon="next" aria-hidden="true" /></button>
            </div>
            {pagination.count ? (
              <div className="project-page-dots" aria-label={`Page ${pagination.page + 1} of ${pagination.count}`}>
                {Array.from({ length: pagination.count }, (_, index) => (
                  <span key={index} aria-hidden="true" data-current={index === pagination.page} />
                ))}
              </div>
            ) : <div className="project-page-dots" aria-label="No project pages"><span aria-hidden="true" /></div>}
          </div>
        </div>
    </Section>
  )
}
