import { profile } from '@portfolio/profile'
import { HERO_PHOTO, JAPAN_FLAG } from './assets'

const DECORATIONS = ['r-steps', 'r-steps2', 'r-dots', 'r-dots2', 'l-steps', 'l-dots']

const gitHubMark = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

export function Hero() {
  const { nameEnFirst, nameEnLast, nation, club, shirtNumber, contact } = profile
  return (
    <section className="hero-wrap">
      <div className="hero-card">
        {DECORATIONS.map((name) => <div key={name} className={`deco ${name}`} aria-hidden />)}
        <div className="bg-number" aria-hidden>{shirtNumber}</div>
        <img src={HERO_PHOTO} alt={nameEnLast} className="photo" />
        <div className="info">
          <div className="rline top" aria-hidden />
          <div className="content">
            <div className="name-group">
              <h1><span className="first">{nameEnFirst}</span>{nameEnLast}</h1>
              <div className="meta">
                <span className="item"><img className="flag" src={JAPAN_FLAG} alt="" />{nation}</span>
                <span className="sep" />
                <span className="item">{club.name}</span>
                <span className="sep" />
                <span className="item">{shirtNumber}</span>
              </div>
            </div>
            <a className="cta" href={contact.github} target="_blank" rel="noreferrer">{gitHubMark}GitHub</a>
          </div>
          <div className="rline bottom" aria-hidden />
        </div>
      </div>
    </section>
  )
}
