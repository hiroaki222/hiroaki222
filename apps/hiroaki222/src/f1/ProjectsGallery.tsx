import type { Project } from '@portfolio/profile'
import type { ReactNode } from 'react'
import { ProjectCard } from './ProjectCard'
import { SectionHeader } from './SectionHeader'

export const ProjectsGallery = ({ projects, controls, moreHref }: { projects: Project[]; controls?: ReactNode; moreHref?: string }) => (
  <section className="gallery-section" id="projects">
    <div className="gallery-inner">
      <SectionHeader title="Projects" />
      {controls}
      <div className="articles">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      {moreHref && <a className="all" href={moreHref}>All Projects</a>}
    </div>
  </section>
)
