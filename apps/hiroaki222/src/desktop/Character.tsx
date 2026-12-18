import { useState } from 'react'

type CharacterProps = {
  src: string
  name: string
  /** What it says when clicked. */
  line: string
}

/** Hops and says something when clicked. */
export function Character({ src, name, line }: CharacterProps) {
  const [clicks, setClicks] = useState(0)
  // A new key starts the animation again on every click.
  return (
    <button type="button" className="character" aria-label={name} onClick={() => setClicks(clicks + 1)}>
      <img key={`picture-${clicks}`} src={src} alt="" draggable={false} data-hopping={clicks > 0 || undefined} />
      {clicks > 0 && <span key={`line-${clicks}`} className="line">{line}</span>}
    </button>
  )
}
