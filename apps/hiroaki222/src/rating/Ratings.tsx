import { useLang, useProfile } from '#/lang'

const STRONG_SCORE = 72

export function Ratings() {
  const { assessment, rating } = useProfile()
  return (
    <section className="stats-card">
      <div className="stats-grid">
        {assessment.axes.map(({ key, label, score }) => (
          <div key={key}>
            <div className="cat-head"><span className="cat-name">{label}</span><span className="cat-score">{score}</span></div>
            {rating.subStats.find((group) => group.key === key)?.items.map((item) => (
              <div key={item.label} className="attr" data-tip={item.why}>
                <div className="attr-row"><span className="attr-name">{item.label}</span><span className="attr-score">{item.score}</span></div>
                <div className="attr-bar"><div className={`attr-fill ${item.score >= STRONG_SCORE ? 'hi' : 'lo'}`} style={{ width: `${item.score}%` }} /></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export function PlayStyles() {
  const lang = useLang()
  const { playstyles } = useProfile().rating
  return (
    <section className="ps-grid">
      {playstyles.map(({ label, ja, en }) => (
        <div key={label} className="ps-card">
          <div className="ps-head"><span className="ps-icon" aria-hidden><span className="ps-icon-core" /></span><span className="ps-name">{label}</span></div>
          <div className="ps-desc">{lang === 'ja' ? ja : (en ?? ja)}</div>
        </div>
      ))}
    </section>
  )
}
