import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { AppIcon } from './AppIcon'
import { APPS, DESKTOP_APPS, DOCK_APPS, DOCK_ORNAMENTS, LINKS, TRASH, type App } from './catalog'
import { useCopy } from './copy'
import { Menubar } from './Menubar'
import { useWindows } from './useWindows'
import { pickWallpaper } from './wallpaper'
import { Window } from './Window'

const WALLPAPERS = ['day', 'sunset', 'starry', 'snow'].map((name) => `/wallpapers/${name}.webp`)

const ExternalLink = ({ icon, label, href }: (typeof LINKS)[number]) => {
  const copy = useCopy()
  return (
    <a href={href} target="_blank" rel="me noreferrer" aria-label={copy.opensInNewTab(label)}>
      <AppIcon name={icon} /><span className="external" aria-hidden><ArrowUpRight size={12} strokeWidth={3} /></span><span className="name">{label}</span>
    </a>
  )
}

export function Desktop() {
  const copy = useCopy()
  const windows = useWindows(['projects', 'bio'])
  const [wallpaper] = useState(() => pickWallpaper(WALLPAPERS))
  const labelOf = ({ label }: App) => label ?? copy.trash
  const frontApp = APPS.find(({ id }) => id === windows.frontId)

  const launcher = (app: App) => (
    <button key={app.id} type="button" data-open={windows.isOpen(app.id) || undefined} onClick={() => windows.raise(app.id)}>
      <AppIcon name={app.id} /><span className="name">{labelOf(app)}</span>
    </button>
  )

  return (
    <div className="desktop" style={{ backgroundImage: `url("${wallpaper}")` }}>
      <Menubar frontLabel={frontApp && labelOf(frontApp)} />
      <nav className="shortcuts" aria-label={copy.desktop}>{DESKTOP_APPS.map(launcher)}</nav>
      <main>
        {/* Drawn in a fixed order, so that raising a window never moves its element and drops a drag. */}
        {APPS.filter(({ id }) => windows.isOpen(id)).map((app) => {
          const { id, screen, Content } = app
          return (
            <Window
              key={id} title={app.title ?? labelOf(app)} screen={screen} frame={windows.frames[id]} order={windows.orderOf(id)}
              isFront={id === windows.frontId} isMinimized={windows.isMinimized(id)} isZoomed={id === windows.zoomedId}
              onFocus={() => windows.raise(id)} onMove={(x, y) => windows.move(id, x, y)} onClose={() => windows.close(id)} onMinimize={() => windows.minimize(id)} onZoom={() => windows.toggleZoom(id)}
            >
              <Content openApp={windows.raise} />
            </Window>
          )
        })}
      </main>
      <nav className="dock glass" aria-label="Dock">
        {DOCK_APPS.map(launcher)}
        {DOCK_ORNAMENTS.map((name) => <AppIcon key={name} name={name} />)}
        {LINKS.map((link) => <ExternalLink key={link.href} {...link} />)}
        <hr />
        {launcher(TRASH)}
      </nav>
    </div>
  )
}
