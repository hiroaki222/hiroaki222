import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

export type Screen = { width: number; height: number }

/** A page inside a window. With a screen it is laid out at that size and scaled to the window; otherwise it fills the window. */
export function Site({ url, label, screen }: { url: string; label: string; screen?: Screen }) {
  const holder = useRef<HTMLDivElement>(null)
  const [holderWidth, setHolderWidth] = useState(0)

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setHolderWidth(entry.contentRect.width))
    observer.observe(holder.current!)
    return () => observer.disconnect()
  }, [])

  const style = screen && ({ '--screen-width': `${screen.width}px`, '--screen-height': `${screen.height}px`, '--scale': holderWidth / screen.width } as CSSProperties)
  return <div ref={holder} className="site" data-scaled={screen && ''} style={style}><iframe src={url} title={label} /></div>
}
