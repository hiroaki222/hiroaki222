import { Button, Facts, Section } from '@hiroaki222/design-system'
import { CodeXml, FlaskConical } from 'lucide-react'
import { EmailButton } from './EmailButton'
import { ExternalButton } from './ExternalButton'
import { useContent } from './LangContext'

const activityIcons = { development: CodeXml, research: FlaskConical }

type Entry = { institution: string; years: string; text: string }

const Entries = ({ items }: { items: Entry[] }) => (
  <ul className="inset entries">
    {items.map(({ institution, years, text }) => <li key={institution}><p className="entry-title">{institution} <span className="note">{years}</span></p><p className="note">{text}</p></li>)}
  </ul>
)

export function Intro({ isBioOpen, onToggleBio }: { isBioOpen: boolean; onToggleBio: () => void }) {
  const { lang, copy, profile: { nameJa, nameEn, summary, activities, facts, contact } } = useContent()
  const [name, otherName] = lang === 'ja' ? [nameJa, nameEn] : [nameEn, nameJa]
  return (
    <header className="intro">
      <div>
        <h1>{name} <span>{otherName}</span></h1>
        <p>{summary}</p>
        <ul className="activities">
          {activities.map(({ kind, text }) => {
            const Icon = activityIcons[kind]
            return <li key={kind}><Icon size={16} aria-hidden /><p>{text}</p></li>
          })}
        </ul>
        <p className="actions"><Button aria-expanded={isBioOpen} onClick={onToggleBio}>{copy.bio}</Button><ExternalButton href={contact.github} rel="me noreferrer">GitHub</ExternalButton></p>
      </div>
      <Facts items={facts} />
    </header>
  )
}

export function Career() {
  const { copy, profile: { work, internshipDigest, education } } = useContent()
  const jobs = [...work, internshipDigest].map((entry) => ({
    ...entry, text: copy.joinClauses([entry.program, 'note' in entry ? entry.note : null].filter((clause) => clause != null)),
  }))
  return (
    <div id="career" className="pair">
      <Section title={copy.career}><Entries items={jobs} /></Section>
      <Section title={copy.education}><Entries items={education.map((entry) => ({ ...entry, text: entry.program }))} /></Section>
    </div>
  )
}

export function Skills() {
  const { copy, profile: { skills } } = useContent()
  return (
    <div id="skills">
      <Section title={copy.anchors.skills}><div className="inset"><Facts items={skills.map(({ label, items }) => ({ term: label, detail: copy.joinItems(items) }))} /></div></Section>
    </div>
  )
}

export function Contact() {
  const { copy } = useContent()
  return (
    <div id="contact">
      <Section title={copy.contact}><div className="inset contact"><p>{copy.contactLine}</p><EmailButton /></div></Section>
    </div>
  )
}
