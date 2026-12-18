import { profile } from '@portfolio/profile'
import { Fragment, useEffect, useState } from 'react'
import { setLang, useLang } from '#/lang'
import { LOGO } from './assets'
import { RaceStrip } from './RaceStrip'
import { useHeightVariable } from './useHeightVariable'

const DESTINATIONS = [
  { href: '/f1/#statistics', label: 'Statistics' },
  { href: '/f1/#biography', label: 'Biography' },
  { href: '/f1/#career', label: 'Career' },
  { href: '/f1/projects/', label: 'Projects' },
  { href: '/f1/#contact', label: 'Contact' },
]
const LANGUAGES = [{ lang: 'ja', label: '日本語' }, { lang: 'en', label: 'English' }] as const

function LanguageToggle() {
  const current = useLang()
  return (
    <div className="lang" role="group" aria-label="Language">
      {LANGUAGES.map(({ lang, label }, index) => (
        <Fragment key={lang}>
          {index > 0 && <span className="lang-sep" aria-hidden>/</span>}
          <button type="button" aria-label={label} aria-pressed={lang === current} onClick={() => setLang(lang)}>{lang.toUpperCase()}</button>
        </Fragment>
      ))}
    </div>
  )
}

function UtilityRow() {
  return (
    <div className="utility" ref={useHeightVariable('--utility-h')}>
      <div className="utility-inner">
        <div className="u-right">
          <LanguageToggle />
          <a href={profile.contact.web} className="pill navy" target="_blank" rel="noreferrer">Engineering</a>
          <a href={profile.contact.github} className="pill red" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </div>
  )
}

export function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const openClass = isMenuOpen ? 'open' : ''

  useEffect(() => {
    document.documentElement.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [isMenuOpen])

  return (
    <header className="site-head">
      <UtilityRow />
      <div className="mainnav" ref={useHeightVariable('--mainnav-h')}>
        <div className="mainnav-inner">
          <div className="nav-deco" aria-hidden />
          <a href="/f1/" className="logo" aria-label={profile.nameEn}><img src={LOGO} alt="HT" /></a>
          <nav>{DESTINATIONS.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}</nav>
          <button className={`menu-btn ${openClass}`} type="button" aria-label="Menu" aria-expanded={isMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className={`mobile-menu striped ${openClass}`} id="mobile-menu" inert={!isMenuOpen}>
        <nav className="mm-nav" aria-label="Mobile">
          {DESTINATIONS.map(({ href, label }) => <a key={href} href={href} onClick={() => setIsMenuOpen(false)}>{label}</a>)}
        </nav>
      </div>
      <RaceStrip />
    </header>
  )
}
