import { useState } from 'react'
import { APPS, DRAWN_ON, type App } from './catalog'
import { widthForHeight, type Frame } from './Window'

type Id = App['id']

const MENUBAR_AND_GAP = 40
const DOCK_AND_GAP = 92
const SIDE_GAP = 12

/** Keeps the share of free space on each side, so that a window drawn in the middle stays there on any screen. */
function fitToScreen({ frame: { x, y, width, height }, screen }: App): Frame {
  const fittedHeight = Math.min(height, innerHeight - MENUBAR_AND_GAP - DOCK_AND_GAP)
  const fittedWidth = Math.min(width, screen ? widthForHeight(fittedHeight, screen) : innerWidth - 2 * SIDE_GAP)
  const freeWidth = innerWidth - fittedWidth
  const freeHeight = innerHeight - fittedHeight
  return {
    x: Math.max(SIDE_GAP, Math.min((x / (DRAWN_ON.width - width)) * freeWidth, freeWidth - SIDE_GAP)),
    y: Math.max(MENUBAR_AND_GAP, Math.min((y / (DRAWN_ON.height - height)) * freeHeight, freeHeight - DOCK_AND_GAP)),
    width: fittedWidth,
    height: fittedHeight,
  }
}

const without = (ids: Id[], id: Id) => ids.filter((other) => other !== id)

export function useWindows(openAtStart: Id[]) {
  /** The last one is in front. */
  const [stack, setStack] = useState(openAtStart)
  const [minimizedIds, setMinimizedIds] = useState<Id[]>([])
  const [zoomedId, setZoomedId] = useState<Id | null>(null)
  const [frames, setFrames] = useState(() => Object.fromEntries(APPS.map((app) => [app.id, fitToScreen(app)])))

  const lower = (id: Id) => {
    setStack((ids) => without(ids, id))
    setZoomedId((current) => (current === id ? null : current))
  }

  return {
    frontId: stack.at(-1),
    frames,
    zoomedId,
    orderOf: (id: Id) => stack.indexOf(id) + 1,
    isMinimized: (id: Id) => minimizedIds.includes(id),
    isOpen: (id: Id) => stack.includes(id) || minimizedIds.includes(id),
    raise: (id: Id) => {
      if (!stack.includes(id) && APPS.find((app) => app.id === id)?.opensZoomed) setZoomedId(id)
      setMinimizedIds((ids) => without(ids, id))
      setStack((ids) => (ids.at(-1) === id ? ids : [...without(ids, id), id]))
    },
    close: (id: Id) => {
      lower(id)
      setMinimizedIds((ids) => without(ids, id))
    },
    minimize: (id: Id) => {
      lower(id)
      setMinimizedIds((ids) => [...ids, id])
    },
    move: (id: Id, x: number, y: number) => setFrames((current) => ({ ...current, [id]: { ...current[id], x, y } })),
    toggleZoom: (id: Id) => setZoomedId((current) => (current === id ? null : id)),
  }
}
