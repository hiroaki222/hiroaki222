import { useProfile } from '#/lang'
import { useCopy } from './copy'

const RATIONALE_URL = 'https://github.com/hiroaki222/hiroaki222/blob/main/packages/profile/data/rating.md?plain=1'

export function Skills() {
  const { assessment, skills } = useProfile()
  const copy = useCopy()
  return (
    <div className="paper">
      <dl className="rating">
        {assessment.axes.map(({ key, label, score }) => (
          <div key={key}><dt>{label}</dt><dd><span className="meter"><span style={{ width: `${score}%` }} /></span>{score}</dd></div>
        ))}
      </dl>
      <dl className="skills">{skills.map(({ label, items }) => <div key={label}><dt>{label}</dt><dd>{copy.joinItems(items)}</dd></div>)}</dl>
      <p className="quiet">{assessment.method} · {assessment.date} · <a href={RATIONALE_URL} target="_blank" rel="noreferrer">{copy.rationale}</a></p>
    </div>
  )
}
