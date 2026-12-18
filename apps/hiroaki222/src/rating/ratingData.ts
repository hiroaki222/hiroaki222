import { profile, type Lang } from '@portfolio/profile'

const POSITION_NOTES: Record<string, Record<Lang, string>> = {
  FS: { ja: 'Full-Stack — フロントエンドからインフラまで', en: 'Full-Stack — frontend to infrastructure' },
  INF: { ja: 'Infrastructure — クラウド / インフラ', en: 'Infrastructure — cloud & IaC' },
  MLR: { ja: 'ML / Research — 機械学習・研究', en: 'ML / Research' },
  REF: { ja: 'Referee — JFA 公認審判員 4級 (実物)', en: 'Referee — JFA Class 4 (real licence)' },
}
export const positionNote = (position: string, lang: Lang) => POSITION_NOTES[position][lang]

export const [MAIN_POSITION, ...OTHER_POSITIONS] = profile.rating.positions

/** Takes a date written DD/MM/YYYY. */
export function ageOn(today: Date, birthDate: string) {
  const [day, month, year] = birthDate.split('/').map(Number)
  const hasHadBirthday = today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day)
  return today.getFullYear() - year - (hasHadBirthday ? 0 : 1)
}
