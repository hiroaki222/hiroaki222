import { useProfile } from '#/lang'
import { Biography } from './Biography'
import { F1Page } from './F1Page'
import { Hero } from './Hero'
import { ProjectsGallery } from './ProjectsGallery'
import { ResearchSection } from './ResearchSection'
import { Statistics } from './Statistics'
import { Tabs } from './Tabs'
import { TeamHistory } from './TeamHistory'

const LATEST_PROJECT_COUNT = 6

export function DriverPage() {
  const { projects } = useProfile()
  return (
    <F1Page lead={<><Tabs /><Hero /></>}>
      <Statistics />
      <Biography />
      <TeamHistory />
      <ProjectsGallery projects={projects.slice(0, LATEST_PROJECT_COUNT)} moreHref="/f1/projects/" />
      <ResearchSection />
    </F1Page>
  )
}
