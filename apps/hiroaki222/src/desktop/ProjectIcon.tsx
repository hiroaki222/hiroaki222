import type { Project } from '@portfolio/profile'
import { AudioWaveform, BookLock, Eye, FileCode, Gamepad2, Gauge, Images, LayoutDashboard, MapPinned, Mic, NotebookPen, Usb, type LucideIcon } from 'lucide-react'
import bio from './icon-images/bio.webp'
import decktime from './icon-images/decktime.webp'
import kugiri from './icon-images/kugiri.webp'

const PICTURES: Record<string, string> = { decktime, kugiri, portfolio: bio }
const GLYPHS: Record<string, LucideIcon> = {
  'aesthetic-data-collector': Images,
  beholder: Eye,
  'civic-inspection-app': Gamepad2,
  'infra-inspection-platform': MapPinned,
  koe: Mic,
  'local-knowledge-llm': BookLock,
  nippo: NotebookPen,
  'personal-portal': LayoutDashboard,
  'review-orchestration-bench': Gauge,
  transcrate: Usb,
  'uvr-headless': AudioWaveform,
}

/** The app's own icon where it has one, otherwise a glyph in the colour of the project's kind. */
export function ProjectIcon({ project: { slug, kind } }: { project: Project }) {
  const Glyph = GLYPHS[slug] ?? FileCode
  return (
    <span className="icon" aria-hidden>
      {PICTURES[slug] ? <img className="tile" src={PICTURES[slug]} alt="" draggable={false} /> : <span className="tile" data-kind={kind}><Glyph /></span>}
    </span>
  )
}
