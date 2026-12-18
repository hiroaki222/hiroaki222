import type { ProjectKind } from '@portfolio/profile'
import { useState } from 'react'
import { useProfile } from '#/lang'
import { F1Page } from './F1Page'
import { KindFilter } from './KindFilter'
import { ProjectsGallery } from './ProjectsGallery'

export function ProjectsPage() {
  const { projects } = useProfile()
  const [hiddenKinds, setHiddenKinds] = useState<ProjectKind[]>([])
  const toggle = (kind: ProjectKind) => setHiddenKinds((kinds) => (kinds.includes(kind) ? kinds.filter((other) => other !== kind) : [...kinds, kind]))
  return (
    <F1Page>
      <ProjectsGallery projects={projects.filter(({ kind }) => !hiddenKinds.includes(kind))} controls={<KindFilter hiddenKinds={hiddenKinds} onToggle={toggle} />} />
    </F1Page>
  )
}
