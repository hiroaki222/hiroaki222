import { useProfile } from '#/lang'
import { BIO_PHOTO } from './assets'
import { SectionHeader } from './SectionHeader'

export function Biography() {
  const { bio, quote, quoteBy, birthDate, birthplace, nation } = useProfile()
  return (
    <section className="bio-section" id="biography">
      <div className="bio-inner">
        <SectionHeader title="Biography" />
        <div className="facts">
          <div className="fact"><span className="fact-label">Date of Birth</span><span className="fact-value">{birthDate}</span></div>
          <div className="fact"><span className="fact-label">Place of Birth</span><span className="fact-value">{birthplace}, {nation}</span></div>
        </div>
        <div className="bio-cols has-photo">
          <div className="photo-wrap striped"><figure className="photo-card"><img src={BIO_PHOTO} alt="" loading="lazy" /></figure></div>
          <div className="bio-text">{bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <figure className="quote">
          <span className="qmark" aria-hidden>””</span>
          <blockquote><p>{quote}</p></blockquote>
          <figcaption>{quoteBy}</figcaption>
        </figure>
      </div>
    </section>
  )
}
