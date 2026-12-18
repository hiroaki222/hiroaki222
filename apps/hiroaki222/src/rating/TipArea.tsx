import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

type Tip = { text: string; target: DOMRect }

const GAP = 9
const EDGE = 8

function TipBubble({ text, target }: Tip) {
  const bubble = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<CSSProperties>({})
  useLayoutEffect(() => {
    const { offsetWidth, offsetHeight } = bubble.current!
    const left = Math.max(EDGE, Math.min(target.left + target.width / 2 - offsetWidth / 2, innerWidth - offsetWidth - EDGE))
    const above = target.top - offsetHeight - GAP
    setPosition({ left, top: above >= EDGE ? above : target.bottom + GAP })
  }, [text, target])
  return <div ref={bubble} className="tip" role="tooltip" style={position}>{text}</div>
}

/** Shows the data-tip of whatever is under the pointer. It is drawn outside the card, whose clip-path would cut it off. */
export function TipArea({ children }: { children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null)
  const update = ({ target }: MouseEvent) => {
    const element = (target as Element).closest<HTMLElement>('[data-tip]')
    setTip(element && { text: element.dataset.tip!, target: element.getBoundingClientRect() })
  }
  return <div onMouseOver={update} onMouseLeave={() => setTip(null)}>{children}{tip && <TipBubble {...tip} />}</div>
}
