import type { Project } from '../../data/portfolio'
import { Section } from '../ui/Section'
import { PixelFire } from '../ui/PixelFire'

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
          {project.demoUrl && <a className="project-link" href={project.demoUrl}>Demo</a>}
        </div>
      </div>
    </article>
  )
}

function EmptyProjectCard() {
  return (
    <div aria-hidden="true" className="pixel-frame grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-4 p-4 sm:p-5">
      <div className="pixel-frame project-thumbnail" />
    </div>
  )
}

export function ProjectsSection({ projects }: { projects: readonly Project[] }) {
  const hasProjects = projects.length > 0

  return (
    <Section id="projects" title="Projects">
      {!hasProjects && <p className="sr-only">No projects published yet.</p>}
      <div className="grid gap-5 lg:grid-cols-2">
        {hasProjects
          ? projects.map((project) => <ProjectCard key={project.id} project={project} />)
          : <><EmptyProjectCard /><EmptyProjectCard /></>}
      </div>
    </Section>
  )
}
