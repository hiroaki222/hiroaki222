import { Activity, BriefcaseBusiness, type LucideIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { profile } from '@portfolio/profile'
import bio from './icon-images/bio.webp'
import decktime from './icon-images/decktime.webp'
import f1 from './icon-images/f1.webp'
import kugiri from './icon-images/kugiri.webp'
import { fruit, recordCrate } from './musicIcons'

const picture = (src: string) => <img className="tile" src={src} alt="" draggable={false} />
const tile = (background: string, content: ReactNode) => <span className="tile" style={{ background }}>{content}</span>
const glyph = (Icon: LucideIcon) => <Icon size={28} strokeWidth={2} aria-hidden />

/** Drawn more than once on the page, and a gradient shared by id disappears together with the window that holds it. */
function Folder() {
  const id = useId()
  return (
    <svg viewBox="0 0 52 52" aria-hidden>
      <defs>
        <linearGradient id={`${id}-back`} x2="0" y2="1"><stop stopColor="#4aa8e8" /><stop offset="1" stopColor="#2f86cf" /></linearGradient>
        <linearGradient id={`${id}-front`} x2="0" y2="1"><stop stopColor="#8fd3fb" /><stop offset="1" stopColor="#4fb0ee" /></linearGradient>
      </defs>
      <path d="M3 13a4 4 0 0 1 4-4h11.5c1.2 0 2.3.5 3 1.4l2 2.3c.5.6 1.200.9 2 .9H45a4 4 0 0 1 4 4V40H3z" fill={`url(#${id}-back)`} />
      <rect x="3" y="18" width="46" height="26" rx="4" fill={`url(#${id}-front)`} />
      <path d="M7 18.500h38" stroke="#fff" strokeOpacity="0.6" strokeLinecap="round" />
    </svg>
  )
}

const htmlFile = (
  <svg viewBox="0 0 52 52" aria-hidden>
    <path d="M11 4h20l10 10v34H11z" fill="#fff" stroke="#98a1aa" strokeLinejoin="round" />
    <path d="M31 4v10h10" fill="#e3e7ea" stroke="#98a1aa" strokeLinejoin="round" />
    <path d="M21 25l-5 5.500 5 5.500M31 25l5 5.500-5 5.500M28 23l-4 15" fill="none" stroke="#e4572e" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const trash = (
  <svg viewBox="0 0 52 52" aria-hidden>
    <defs><linearGradient id="can" x2="1" y2="0"><stop stopColor="#d9dee3" /><stop offset="0.35" stopColor="#fbfcfd" /><stop offset="1" stopColor="#c3cad1" /></linearGradient></defs>
    <path d="M10 12h32l-3.200 33a4 4 0 0 1-4 3.500H17.200a4 4 0 0 1-4-3.500z" fill="url(#can)" fillOpacity="0.92" stroke="#98a1aa" strokeOpacity="0.7" />
    <path d="M18.500 18l1.500 25M26 18v25M33.500 18L32 43" stroke="#98a1aa" strokeOpacity="0.65" strokeWidth="1.500" strokeLinecap="round" />
    <ellipse cx="26" cy="11" rx="17.500" ry="4.500" fill="#eef1f4" stroke="#98a1aa" strokeOpacity="0.8" />
    <ellipse cx="26" cy="11.500" rx="13.500" ry="2.600" fill="#8d969f" fillOpacity="0.5" />
  </svg>
)

const github = (
  <svg className="mark" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.200.82.64-.18 1.320-.27 2-.27s1.360.09 2 .27c1.530-1.040 2.200-.82 2.200-.82.44 1.100.16 1.920.08 2.120.51.56.82 1.270.82 2.150 0 3.070-1.870 3.750-3.650 3.950.29.25.54.73.54 1.480 0 1.070-.01 1.930-.01 2.200 0 .21.15.46.55.38A8.010 8.010 0 0 0 16 8c0-4.420-3.580-8-8-8z" />
  </svg>
)

const ICONS = {
  projects: <Folder />,
  bio: picture(bio),
  skills: tile('linear-gradient(#4b5563, #1f2630)', <span style={{ color: '#6ee787' }}>{glyph(Activity)}</span>),
  github: tile('linear-gradient(#3d434b, #15181c)', github),
  business: tile('linear-gradient(#f2478d, rgb(218 0 92))', glyph(BriefcaseBusiness)),
  f1: picture(f1),
  eafc: tile('linear-gradient(135deg, #f8e7a8, #d9b24c 60%, #b98a24)', <strong className="score">{profile.assessment.overall}</strong>),
  decktime: picture(decktime),
  kugiri: picture(kugiri),
  fruit: tile('linear-gradient(#5b5c66, #36373e)', fruit),
  recordCrate: tile('#0b0b0d', recordCrate),
  trash,
  aiSlop: htmlFile,
}

export type IconName = keyof typeof ICONS

export function AppIcon({ name }: { name: IconName }) {
  return <span className="icon" aria-hidden>{ICONS[name]}</span>
}
