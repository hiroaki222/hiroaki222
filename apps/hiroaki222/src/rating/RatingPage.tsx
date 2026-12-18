import { profile } from '@portfolio/profile'
import { setLang, useLang, useProfile } from '#/lang'
import { PlayerCard } from './PlayerCard'
import { ProfilePanel } from './ProfilePanel'
import { PlayStyles, Ratings } from './Ratings'
import { TipArea } from './TipArea'

const RATIONALE_URL = 'https://github.com/hiroaki222/hiroaki222/blob/main/packages/profile/data/rating.md'

function Header() {
  const lang = useLang()
  return (
    <header className="top">
      <span className="top-season">{profile.currentSeason} Ratings</span>
      <span className="lang-toggle">
        <button type="button" aria-pressed={lang === 'ja'} onClick={() => setLang('ja')}>JA</button>
        <span className="lang-sep">/</span>
        <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </span>
    </header>
  )
}

function Footer() {
  const { method, date } = useProfile().assessment
  return (
    <footer>
      <p>Design inspired by EA SPORTS FC™ player ratings. Not affiliated with Electronic Arts.</p>
      <p>{method} · {date} · <a href={RATIONALE_URL} target="_blank" rel="noreferrer">{useLang() === 'ja' ? 'スコア根拠 (GitHub)' : 'Score rationale (GitHub)'}</a></p>
    </footer>
  )
}

export const RatingPage = () => (
  <TipArea>
    <Header />
    <div className="layout">
      <aside><PlayerCard /><ProfilePanel /></aside>
      <main>
        <div className="player-name"><div className="first">{profile.nameEnFirst}</div><h1>{profile.nameEnLast}</h1></div>
        <Ratings />
        <PlayStyles />
      </main>
    </div>
    <Footer />
  </TipArea>
)
