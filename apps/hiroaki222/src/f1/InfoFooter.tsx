import { profile } from '@portfolio/profile'
import { useState } from 'react'
import { useProfile } from '#/lang'
import { JAPAN_FLAG } from './assets'

const { nameJa, nameEn, nation, roleShort, location, club, contact } = profile

/** The address is put together only on a click, so that it is not in the page for harvesters. */
function EmailLink() {
  const [isRevealed, setIsRevealed] = useState(false)
  if (!isRevealed) return <a href="#contact" onClick={(event) => { event.preventDefault(); setIsRevealed(true) }}>Show email</a>
  const address = `${contact.emailUser}@${contact.emailDomain}`
  return <a href={`mailto:${address}`}>{address}</a>
}

export function InfoFooter() {
  const { lab } = useProfile().club
  return (
    <section className="info-footer" id="contact">
      <div className="info-footer-inner">
        <div>
          <h3>Profile</h3>
          <dl>
            <dt>Name</dt><dd>{nameJa} ({nameEn})</dd>
            <dt>Nation</dt><dd className="nation"><img src={JAPAN_FLAG} alt="" /> {nation}</dd>
            <dt>Position</dt><dd>{roleShort}</dd>
            <dt>Base</dt><dd>{location}</dd>
          </dl>
        </div>
        <div>
          <h3>Affiliation</h3>
          <dl>
            <dt>Institute</dt><dd>{club.name}</dd>
            <dt>Since</dt><dd>{club.since}</dd>
            <dt>Class</dt><dd>{club.class}</dd>
            <dt>Lab</dt><dd>{lab}</dd>
          </dl>
        </div>
        <div>
          <h3>Contact</h3>
          <dl>
            <dt>GitHub</dt><dd><a href={contact.github} target="_blank" rel="noreferrer">{contact.github.replace('https://', '')}</a></dd>
            <dt>Web</dt><dd><a href={contact.web} target="_blank" rel="noreferrer">{contact.webLabel}</a></dd>
            <dt>Email</dt><dd><EmailLink /></dd>
          </dl>
        </div>
      </div>
      <div className="credit">
        <p>Design inspired by <a href="https://www.formula1.com" target="_blank" rel="noreferrer">formula1.com</a>. Not affiliated with Formula 1 or FOM.</p>
        <p>© {new Date().getFullYear()} {nameEn}. All rights reserved.</p>
      </div>
    </section>
  )
}
