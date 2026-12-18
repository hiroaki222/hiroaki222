import { profile } from '@portfolio/profile'
import type { ReactNode } from 'react'
import { useLang } from '#/lang'
import { JAPAN_FLAG } from './assets'
import { SectionHeader } from './SectionHeader'

const { work, education, internships, publications, projects, careerCounts, club } = profile
const affiliations = [...work, ...education]
const currentYear = new Date().getFullYear()
const firstYear = Math.min(...affiliations.flatMap(({ years }) => years.match(/\d{4}/g)?.map(Number) ?? []))
const masterGrade = Math.max(1, currentYear - Number(club.since) + 1)

const CAREER_STATS = [
  { label: 'Affiliations', value: affiliations.length },
  { label: 'Internships', value: internships.length },
  { label: 'Years Active', value: currentYear - firstYear + 1 },
  { label: 'Publications', value: careerCounts?.publications ?? publications.length },
  { label: 'Projects', value: careerCounts?.projects ?? projects.length },
]

const Stat = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="stat"><span className="stat-label">{label}</span><span className="stat-value">{children}</span></div>
)

function Season() {
  const lang = useLang()
  return (
    <div>
      <h3 className="season-title">{profile.currentSeason} Season</h3>
      <div className="pair-group">
        <Stat label="Grade">M{masterGrade}</Stat>
        <Stat label="Affiliation">{club.name}</Stat>
      </div>
      <div className="pair-group">
        <Stat label="Name">{lang === 'ja' ? profile.nameJa : profile.nameEn}</Stat>
        <Stat label="Nation"><img className="flag" src={JAPAN_FLAG} alt="" />{profile.nation}</Stat>
        <Stat label="Position">{profile.roleShort}</Stat>
        <Stat label="Base">{profile.location}</Stat>
      </div>
      <div className="pair-group">
        <div className="stat stat-wide">
          <span className="stat-label">Licence</span>
          <span className="stat-value stat-lines">
            {profile.licences?.map(({ ja, en }) => <span key={ja} className="stat-line">{lang === 'ja' ? ja : (en ?? ja)}</span>)}
          </span>
        </div>
      </div>
    </div>
  )
}

export const Statistics = () => (
  <section className="stats-section" id="statistics">
    <div className="stats-inner">
      <SectionHeader title="Statistics" hasSeparator={false} />
      <div className="stats-cols">
        <Season />
        <aside className="career">
          <h3 className="career-title">Career Stats</h3>
          {CAREER_STATS.map(({ label, value }) => <div key={label} className="career-row"><span className="career-label">{label}</span><b className="career-value">{value}</b></div>)}
        </aside>
      </div>
    </div>
  </section>
)
