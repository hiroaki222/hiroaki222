import { useState } from 'react'
import { useContent } from './LangContext'

/** The address is put together only on a click, so that it is not in the page for harvesters. */
export function EmailLink() {
  const { copy, profile: { contact: { emailUser, emailDomain } } } = useContent()
  const [isRevealed, setIsRevealed] = useState(false)
  if (!isRevealed) return <a className="email" href="#contact" onClick={(event) => { event.preventDefault(); setIsRevealed(true) }}>{copy.showEmail}</a>
  const address = `${emailUser}@${emailDomain}`
  return <a className="email" href={`mailto:${address}`}>{address}</a>
}
