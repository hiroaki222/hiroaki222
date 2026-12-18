import type { ComponentType } from 'react'
import { AiSlop } from './AiSlop'
import type { IconName } from './AppIcon'
import { Bio } from './Bio'
import { Projects } from './Projects'
import { Site, type Screen } from './Site'
import { Skills } from './Skills'
import { Trash } from './Trash'
import type { Frame } from './Window'

export type App = {
  id: IconName
  /** Left out where the name is translated. */
  label?: string
  title?: string
  /** Where the window opens on a screen of DRAWN_ON. */
  frame: Frame
  screen?: Screen
  opensZoomed?: boolean
  Content: ComponentType<{ openApp: (id: IconName) => void }>
}

export const DRAWN_ON: Screen = { width: 1440, height: 860 }
const WIDE_SCREEN: Screen = { width: 1440, height: 810 }
const PHONE_SCREEN: Screen = { width: 390, height: 844 }

/** A page of its own, opened inside a window. */
const site = (id: IconName, label: string, url: string, frame: Frame, screen?: Screen): App => ({
  id, label, frame, screen, title: url.replace('https://', '').replace(/^\//, 'hiroaki222.com/'), Content: () => <Site url={url} label={label} screen={screen} />,
})

export const DOCK_APPS: App[] = [
  { id: 'projects', title: 'projects', label: 'Projects', Content: Projects, frame: { x: 40, y: 56, width: 860, height: 500 } },
  { id: 'bio', title: 'bio.md', label: 'Bio', Content: Bio, frame: { x: 490, y: 140, width: 460, height: 600 } },
  { id: 'skills', title: 'skills.md', label: 'Skills', Content: Skills, frame: { x: 300, y: 130, width: 620, height: 520 } },
]
export const TRASH: App = { id: 'trash', Content: Trash, frame: { x: 620, y: 250, width: 640, height: 420 } }
/** Found inside the trash. */
export const TRASHED_APPS: App[] = [
  { id: 'aiSlop', label: 'ai-slop.html', opensZoomed: true, Content: AiSlop, frame: { x: 420, y: 90, width: 600, height: 640 } },
]
export const DESKTOP_APPS: App[] = [
  site('f1', 'F1', '/f1/', { x: 120, y: 60, width: 1120, height: 670 }, WIDE_SCREEN),
  site('eafc', 'EAFC', '/rating/', { x: 60, y: 60, width: 1240, height: 670 }),
  site('decktime', 'decktime', 'https://decktime.hiroaki222.com', { x: 900, y: 50, width: 392, height: 884 }, PHONE_SCREEN),
  site('kugiri', 'kugiri', 'https://kugiri.hiroaki222.com', { x: 280, y: 90, width: 860, height: 580 }),
]
export const APPS = [...DOCK_APPS, ...DESKTOP_APPS, TRASH, ...TRASHED_APPS]

/** In the Dock for those who recognise them. They open nothing. */
export const DOCK_ORNAMENTS: IconName[] = ['fruit', 'recordCrate']

export const LINKS: { icon: IconName; label: string; href: string }[] = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/hiroaki222' },
  { icon: 'business', label: 'h-takahara.com', href: 'https://h-takahara.com' },
]
