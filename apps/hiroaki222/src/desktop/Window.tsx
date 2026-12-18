import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { useCopy } from './copy'
import type { Screen } from './Site'
import { useFadeOut } from './useFadeOut'

export type Frame = { x: number; y: number; width: number; height: number }

const BORDER = 2
const TITLEBAR_AND_BORDER = 38 + BORDER

/** The window width at which the content keeps the proportions of the screen. */
export const widthForHeight = (height: number, screen: Screen) => Math.round(((height - TITLEBAR_AND_BORDER) * screen.width) / screen.height) + BORDER

type WindowProps = {
  title: string
  frame: Frame
  /** Keeps these proportions when zoomed. */
  screen?: Screen
  order: number
  isFront: boolean
  isZoomed: boolean
  /** Kept in place but hidden, so that the page inside does not start over. */
  isMinimized: boolean
  onFocus: () => void
  onMove: (x: number, y: number) => void
  onClose: () => void
  onMinimize: () => void
  onZoom: () => void
  children: ReactNode
}

export function Window({ title, frame, screen, order, isFront, isZoomed, isMinimized, onFocus, onMove, onClose, onMinimize, onZoom, children }: WindowProps) {
  const copy = useCopy()
  const { ref, fadeOutThen } = useFadeOut()
  const grip = useRef<{ x: number; y: number } | null>(null)

  const startDrag = (event: PointerEvent<HTMLElement>) => {
    if (isZoomed || (event.target as Element).closest('button')) return
    grip.current = { x: event.clientX - frame.x, y: event.clientY - frame.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const drag = (event: PointerEvent) => {
    if (grip.current) onMove(event.clientX - grip.current.x, Math.max(30, event.clientY - grip.current.y))
  }

  return (
    <section
      ref={ref}
      className="window" aria-label={title} hidden={isMinimized} data-front={isFront || undefined} data-zoomed={isZoomed || undefined} data-proportional={screen && ''}
      style={{ left: frame.x, top: frame.y, width: frame.width, height: frame.height, zIndex: order, '--ratio': screen && screen.width / screen.height } as CSSProperties}
      onPointerDownCapture={(event) => { if (!(event.target as Element).closest('.lights')) onFocus(); }}
    >
      <header className="titlebar" onPointerDown={startDrag} onPointerMove={drag} onPointerUp={() => { grip.current = null; }} onDoubleClick={onZoom}>
        <span className="lights">
          <button type="button" className="light close" aria-label={copy.closeWindow(title)} onClick={() => fadeOutThen(onClose)} />
          <button type="button" className="light minimize" aria-label={copy.minimizeWindow(title)} onClick={() => fadeOutThen(onMinimize)} />
          <button type="button" className="light zoom" aria-label={copy.zoomWindow(title)} onClick={onZoom} />
        </span>
        <h2>{title}</h2>
      </header>
      <div className="content">{children}</div>
    </section>
  )
}
