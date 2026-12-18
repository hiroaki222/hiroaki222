import { profile, type Lang } from '@portfolio/profile'
import type { ReactNode } from 'react'
import { useLang } from '#/lang'
import { MAIN_POSITION, OTHER_POSITIONS, ageOn, positionNote } from './ratingData'

const COPY = {
  ja: {
    position: 'ポジション', weakFoot: '逆足', weakFootNote: 'ほんまに無理', skillMoves: 'スキルムーブ', skillMovesNote: '新技術キャッチアップの速さ',
    foot: '利き足', footValue: '右', birthDate: '生年月日', nation: '国籍', nationValue: '日本', club: 'クラブ', otherPositions: '代替ポジション',
  },
  en: {
    position: 'Position', weakFoot: 'Weak Foot', weakFootNote: 'Honestly hopeless', skillMoves: 'Skill Moves', skillMovesNote: 'Adopting new tech on release',
    foot: 'Preferred Foot', footValue: profile.foot, birthDate: 'Date of Birth', nation: 'Nation', nationValue: profile.nation, club: 'Club', otherPositions: 'Alternative Positions',
  },
} satisfies Record<Lang, Record<string, string>>

const Item = ({ label, children }: { label: string; children: ReactNode }) => <div className="p-item"><div className="p-label">{label}</div><div className="p-value">{children}</div></div>
const Stars = ({ count, note }: { count: number; note: string }) => <span className="stars" data-tip={note}>{'★'.repeat(count)}{'☆'.repeat(5 - count)}</span>
const Position = ({ name, lang }: { name: string; lang: Lang }) => <span className="tag" data-tip={positionNote(name, lang)}>{name}</span>

export function ProfilePanel() {
  const lang = useLang()
  const copy = COPY[lang]
  const { rating, birthDate, club } = profile
  return (
    <div className="panel">
      <Item label={copy.position}><Position name={MAIN_POSITION} lang={lang} /></Item>
      <Item label={copy.weakFoot}><Stars count={rating.weakFoot} note={copy.weakFootNote} /></Item>
      <Item label={copy.skillMoves}><Stars count={rating.skillMoves} note={copy.skillMovesNote} /></Item>
      <Item label={copy.foot}>{copy.footValue}</Item>
      {birthDate && <Item label={copy.birthDate}>{birthDate} ({ageOn(new Date(), birthDate)})</Item>}
      <Item label={copy.nation}>{copy.nationValue}</Item>
      <Item label={copy.club}>{club.name}</Item>
      <Item label={copy.otherPositions}>{OTHER_POSITIONS.map((name) => <Position key={name} name={name} lang={lang} />)}</Item>
    </div>
  )
}
