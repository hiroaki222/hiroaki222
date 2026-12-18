import { useRef } from 'react'
import { flushSync } from 'react-dom'

/** Fades the element out before it goes away, as the mirror of the `open` animation in desktop.css. */
export function useFadeOut() {
  const ref = useRef<HTMLElement>(null)
  const isLeaving = useRef(false)

  const fadeOutThen = async (leave: () => void) => {
    if (isLeaving.current) return
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return leave()
    isLeaving.current = true
    const fade = ref.current.animate({ opacity: 0, scale: 0.985 }, { duration: 140, easing: 'ease-in', fill: 'forwards' })
    await fade.finished
    // Gone from the page before the fade is undone, so that it never flashes back.
    flushSync(leave)
    fade.cancel()
    isLeaving.current = false
  }

  return { ref, fadeOutThen }
}
