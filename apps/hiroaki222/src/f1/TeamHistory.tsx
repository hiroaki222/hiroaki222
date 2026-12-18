import type { EducationEntry, LoanEntry } from '@portfolio/profile'
import { useProfile } from '#/lang'
import { SectionHeader } from './SectionHeader'

/** A finished stay does not count its last year; a current one counts up to this year. */
function seasonsIn(years: string) {
  const [start, end] = years.match(/\d{4}/g)!.map(Number)
  return end ? end - start : new Date().getFullYear() - start + 1
}

function TeamRow({ years, institution, program, note, swatch = '', swatchColor, former }: EducationEntry) {
  const formerClass = former ? 'former' : ''
  return (
    <div className="team-row">
      <div className="yr">{years}</div>
      <div className={swatch.length > 3 ? 'swatch long' : 'swatch'} style={{ background: swatchColor }}>{swatch}</div>
      <div>
        <div className={`team-name ${formerClass}`}>{institution}</div>
        <div className={`team-role ${formerClass}`}>{note ? `${program} · ${note}` : program}</div>
      </div>
      <div className="apps"><b>{seasonsIn(years)}</b><span>seasons</span></div>
    </div>
  )
}

/** Internships, shown as a footballer's loans: apart from the clubs the player belonged to. */
const LoanSpells = ({ loans }: { loans: LoanEntry[] }) => (
  <div className="loans">
    <h3 className="loans-title">Loan Spells</h3>
    <div className="loan-rows">
      {loans.map(({ years, institution }) => (
        <div key={institution} className="loan-row"><div className="loan-yr">{years}</div><div className="loan-name">{institution}</div><div className="loan-tag">Internship</div></div>
      ))}
    </div>
  </div>
)

export function TeamHistory() {
  const { work, education, internships } = useProfile()
  return (
    <section className="career-section" id="career">
      <div className="career-inner">
        <SectionHeader title="Career History" />
        <div className="teams">{[...work, ...education].map((entry) => <TeamRow key={entry.institution} {...entry} />)}</div>
        <LoanSpells loans={internships} />
      </div>
    </section>
  )
}
