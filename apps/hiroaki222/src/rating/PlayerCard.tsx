import { profile } from '@portfolio/profile'
import { HERO_PHOTO } from '#/f1/assets'
import { useLang } from '#/lang'
import { MAIN_POSITION, positionNote } from './ratingData'

const { assessment, nameEn, nameEnLast, nation, club } = profile

export const PlayerCard = () => (
  <div className="fut-card">
    <div className="fut-head">
      <div className="fut-ovr">
        <div className="fut-ovr-num">{assessment.overall}</div>
        <div className="fut-ovr-pos" data-tip={positionNote(MAIN_POSITION, useLang())}>{MAIN_POSITION}</div>
      </div>
      <div className="fut-photo-box"><img className="fut-photo" src={HERO_PHOTO} alt={nameEn} /></div>
    </div>
    <div className="fut-name">{nameEnLast}</div>
    <div className="fut-stats">
      {assessment.axes.map(({ key, label, score }) => <div key={key} data-tip={label}><div className="fut-stat-key">{key}</div><div className="fut-stat-val">{score}</div></div>)}
    </div>
    <div className="fut-meta"><span className="flag" role="img" title={nation} aria-label={nation} /><span className="fut-club">{club.name}</span></div>
  </div>
)
