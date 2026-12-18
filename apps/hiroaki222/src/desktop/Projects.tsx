import { displayMonth, type ProjectKind } from '@portfolio/profile'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { useProfile } from '#/lang'
import { useCopy } from './copy'
import { ProjectIcon } from './ProjectIcon'

const FOLDERS: ('all' | ProjectKind)[] = ['all', 'client', 'research', 'internship', 'oss', 'personal']

export function Projects() {
  const { projects } = useProfile()
  const copy = useCopy()
  const [folder, setFolder] = useState(FOLDERS[0])
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug)
  const listed = projects.filter(({ kind }) => folder === 'all' || kind === folder)
  const selected = listed.find(({ slug }) => slug === selectedSlug) ?? listed[0]

  return (
    <div className="finder">
      <nav className="sidebar" aria-label={copy.folders}>
        {FOLDERS.map((name) => (
          <button key={name} type="button" aria-pressed={name === folder} onClick={() => setFolder(name)}><span className="tag" data-kind={name} />{name === 'all' ? copy.all : copy.kinds[name]}</button>
        ))}
      </nav>
      <ul className="files">
        {listed.map((project) => (
          <li key={project.slug}>
            <button type="button" aria-pressed={project === selected} onClick={() => setSelectedSlug(project.slug)}><ProjectIcon project={project} /><span>{project.name}</span><time>{displayMonth(project.releaseDate)}</time></button>
          </li>
        ))}
      </ul>
      <article className="preview">
        <header key={selected.slug}><ProjectIcon project={selected} /><h3>{selected.name}</h3></header>
        <p>{selected.description}</p>
        <dl className="info">
          <div><dt>{copy.info.kind}</dt><dd><span className="tag" data-kind={selected.kind} />{copy.kinds[selected.kind]}</dd></div>
          <div><dt>{copy.info.released}</dt><dd>{displayMonth(selected.releaseDate)}</dd></div>
          <div><dt>{copy.info.role}</dt><dd>{selected.role}</dd></div>
        </dl>
        <p className="stack">{selected.stack.map((technology) => <code key={technology}>{technology}</code>)}</p>
        {[selected.deployUrl, selected.url].filter((url) => url !== undefined).map((url) => <a key={url} href={url} target="_blank" rel="noreferrer">{url.replace('https://', '')}<ArrowUpRight size={14} aria-hidden /></a>)}
      </article>
    </div>
  )
}
