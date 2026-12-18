import type { Project } from '@portfolio/profile'
import { Fragment } from 'react'
import { useLang } from '#/lang'
import { KIND_LABELS } from './projectKinds'

/** '2026 –' for a project that still goes on. */
const yearLabel = ({ releaseDate, ongoing }: Project) => releaseDate.slice(0, 4) + (ongoing ? ' –' : '')

const Stack = ({ names }: { names: string[] }) => (
  <div className="stack">
    <span className="stack-lbl">Stack</span>
    <span className="stack-val">
      {names.map((name, index) => <Fragment key={name}>{index > 0 && <> <span className="stack-sep">/</span> </>}<span className="stack-item">{name}</span></Fragment>)}
    </span>
  </div>
)

export function ProjectCard({ project }: { project: Project }) {
  const { kind, name, description, stack, url, deployUrl } = project
  return (
    <div className="article">
      <div className="body">
        <div className="meta"><span className="cat">{KIND_LABELS[useLang()][kind]}</span><span className="time">{yearLabel(project)}</span></div>
        <h3>{name}</h3>
        <p>{description}</p>
        <Stack names={stack} />
        <div className="actions">
          {deployUrl && <a className="more launch" href={deployUrl} target="_blank" rel="noreferrer">Launch</a>}
          {url && <a className="more" href={url} target="_blank" rel="noreferrer">View Repo</a>}
          {!url && !deployUrl && <span className="more locked">Private Repo</span>}
        </div>
      </div>
    </div>
  )
}
