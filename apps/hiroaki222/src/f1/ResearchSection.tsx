import type { Publication } from '@portfolio/profile'
import { useProfile } from '#/lang'
import { SectionHeader } from './SectionHeader'

function PublicationRow({ name, description, venue, authorship, releaseDate, url }: Publication) {
  const content = (
    <>
      <div className="pub-yr">{releaseDate.slice(0, 4)}</div>
      <div><div className="pub-name">{name}</div><p className="pub-desc">{venue} · {authorship}</p><p className="pub-desc">{description}</p></div>
    </>
  )
  return url ? <a className="pub-row" href={url} target="_blank" rel="noreferrer">{content}</a> : <div className="pub-row">{content}</div>
}

export function ResearchSection() {
  const { research, publications } = useProfile()
  return (
    <section className="research-section" id="research">
      <div className="research-inner">
        <SectionHeader title="Research" />
        <div className="prose">{research.trim().split(/\n+/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="pubs">
          <h3 className="pubs-title">Publications</h3>
          <div className="pub-rows">{publications.map((publication) => <PublicationRow key={publication.slug} {...publication} />)}</div>
        </div>
      </div>
    </section>
  )
}
