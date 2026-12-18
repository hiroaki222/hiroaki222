import { Button, LinkedTable, Section, Tag } from '@hiroaki222/design-system'
import { displayMonth, type Project, type ProjectKind } from '@portfolio/profile'
import { useState } from 'react'
import { useContent } from './LangContext'

/** Most relevant first to a reader who hires. */
const KINDS: ProjectKind[] = ['client', 'research', 'internship', 'oss', 'personal']
/** The stylesheet hides the rows after this one, so that sorting picks the first five out of all of them. */
const FOLDED_COUNT = 5

type Selection = { selectedSlug: string; onSelect: (slug: string) => void }

const asRow = <Entry extends { slug: string }>(entry: Entry) => ({ ...entry, id: entry.slug })

export function ProjectTable({ selectedSlug, onSelect }: Selection) {
  const { copy, profile: { projects } } = useContent()
  const [isShowingAll, setIsShowingAll] = useState(false)
  return (
    <div id="projects" data-folded={isShowingAll ? undefined : ''}>
      <Section title={copy.project.list}>
        <LinkedTable
          label={copy.project.list} nameHeader={copy.project.name} nameWidth="17rem" nameSortBy={({ name }) => name} initialSort={{ id: 'kind', isDescending: true }}
          rows={projects.map(asRow)} selectedId={selectedSlug} onSelect={onSelect} emptyMessage=""
          columns={[
            { id: 'kind', header: copy.project.kind, width: '8rem', cell: ({ kind }) => <Tag part={KINDS.indexOf(kind)}>{copy.kinds[kind]}</Tag>, sortBy: ({ kind }: Project) => -KINDS.indexOf(kind) },
            { id: 'tagline', header: copy.project.tagline, cell: ({ tagline }) => tagline, isWideOnly: true },
            { id: 'period', header: copy.project.period, width: '7rem', cell: ({ releaseDate }) => displayMonth(releaseDate), sortBy: ({ releaseDate }) => releaseDate, isWideOnly: true },
          ]}
        />
        <p className="inset more">
          <Button aria-expanded={isShowingAll} onClick={() => setIsShowingAll(!isShowingAll)}>{isShowingAll ? copy.showLess(FOLDED_COUNT) : copy.showMore(projects.length - FOLDED_COUNT)}</Button>
        </p>
      </Section>
    </div>
  )
}

export function PublicationTable({ selectedSlug, onSelect }: Selection) {
  const { copy, profile: { publications } } = useContent()
  return (
    <div id="research">
      <Section title={copy.anchors.research}>
        <LinkedTable
          label={copy.anchors.research} nameHeader={copy.paper.name} nameWidth="46%" rows={publications.map(asRow)} selectedId={selectedSlug} onSelect={onSelect} emptyMessage=""
          columns={[
            { id: 'venue', header: copy.paper.venue, width: '17%', cell: ({ venue }) => venue, isWideOnly: true },
            { id: 'authorship', header: copy.paper.authorship, width: '26%', cell: ({ authorship }) => authorship, isWideOnly: true },
            { id: 'period', header: copy.paper.period, cell: ({ releaseDate }) => displayMonth(releaseDate), isWideOnly: true },
          ]}
        />
      </Section>
    </div>
  )
}
