import { Bar, Button, Workspace } from '@hiroaki222/design-system'
import type { Lang } from '@portfolio/profile'
import { useState } from 'react'
import { BioDetail, ProjectDetail, PublicationDetail } from './Details'
import { ExternalButton } from './ExternalButton'
import { LangProvider, useContent } from './LangContext'
import { Career, Contact, Intro, Skills } from './Sections'
import { ProjectTable, PublicationTable } from './Tables'

type EntryKind = 'project' | 'paper'
type Panel = { kind: 'bio' } | { kind: EntryKind; slug: string }

function TopBar() {
  const { lang, copy } = useContent()
  return (
    <Bar end={<span className="actions">
      <Button tone="quiet" nativeButton={false} render={<a href={lang === 'ja' ? '/en/' : '/'} hrefLang={lang === 'ja' ? 'en' : 'ja'} />}>{copy.otherLanguage}</Button>
      <ExternalButton href="https://hiroaki222.com" rel="me noreferrer" aria-label={copy.playgroundLabel}><span className="path">~/playground</span></ExternalButton>
      <Button tone="primary" nativeButton={false} render={<a href="#contact" />}>{copy.contactMe}</Button>
    </span>}>
      <nav className="anchors" aria-label={copy.anchorsLabel}>
        {Object.entries(copy.anchors).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
    </Bar>
  )
}

function PanelContent({ panel }: { panel: Panel }) {
  const { profile } = useContent()
  if (panel.kind === 'bio') return <BioDetail />
  const { kind, slug } = panel
  if (kind === 'project') return <ProjectDetail key={slug} project={profile.projects.find((project) => project.slug === slug)!} />
  return <PublicationDetail key={slug} publication={profile.publications.find((publication) => publication.slug === slug)!} />
}

function Sheet() {
  const { copy } = useContent()
  const panelLabels: Record<Panel['kind'], string> = { bio: copy.bio, project: copy.project.detail, paper: copy.paper.detail }
  const [panel, setPanel] = useState<Panel | null>(null)
  const selectedSlug = (kind: EntryKind) => (panel?.kind === kind ? panel.slug : '')
  const toggle = (kind: EntryKind) => (slug: string) => setPanel(slug === selectedSlug(kind) ? null : { kind, slug })

  return (
    <Workspace
      inspectorLabel={panelLabels[panel?.kind ?? 'project']}
      isInspectorOpen={panel !== null}
      onInspectorOpenChange={(isOpen) => { if (!isOpen) setPanel(null) }}
      inspector={panel && <PanelContent panel={panel} />}
    >
      <div className="sheet">
        <Intro isBioOpen={panel?.kind === 'bio'} onToggleBio={() => setPanel(panel?.kind === 'bio' ? null : { kind: 'bio' })} />
        <ProjectTable selectedSlug={selectedSlug('project')} onSelect={toggle('project')} />
        <PublicationTable selectedSlug={selectedSlug('paper')} onSelect={toggle('paper')} />
        <Career />
        <Skills />
        <Contact />
      </div>
    </Workspace>
  )
}

export const Home = ({ lang }: { lang: Lang }) => (
  <LangProvider lang={lang}><TopBar /><Sheet /></LangProvider>
)
