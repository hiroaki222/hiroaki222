import { Facts, Inspector, InspectorSection, Tag } from '@hiroaki222/design-system'
import { displayMonth, type Project, type Publication } from '@portfolio/profile'
import { ExternalButton } from './ExternalButton'
import { useContent } from './LangContext'

export function BioDetail() {
  const { copy, profile: { bio } } = useContent()
  return (
    <Inspector title={copy.bio}>
      {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </Inspector>
  )
}

export function ProjectDetail({ project: { name, description, role, releaseDate, stack, url, deployUrl } }: { project: Project }) {
  const { copy } = useContent()
  return (
    <Inspector title={name} actions={(deployUrl || url) && <>{deployUrl && <ExternalButton href={deployUrl}>{copy.project.open}</ExternalButton>}{url && <ExternalButton href={url}>GitHub</ExternalButton>}</>}>
      <p>{description}</p>
      <Facts items={[{ term: copy.project.role, detail: role }, { term: copy.project.period, detail: displayMonth(releaseDate) }]} />
      <InspectorSection title={copy.project.stack}>
        <p className="tags">{stack.map((technology) => <Tag key={technology}>{technology}</Tag>)}</p>
      </InspectorSection>
    </Inspector>
  )
}

export function PublicationDetail({ publication: { name, description, venue, authorship, releaseDate, url } }: { publication: Publication }) {
  const { copy } = useContent()
  return (
    <Inspector title={name} actions={url && <ExternalButton href={url}>{copy.paper.open}</ExternalButton>}>
      <p>{description}</p>
      <Facts items={[{ term: copy.paper.venue, detail: venue }, { term: copy.paper.authorship, detail: authorship }, { term: copy.paper.period, detail: displayMonth(releaseDate) }]} />
    </Inspector>
  )
}
