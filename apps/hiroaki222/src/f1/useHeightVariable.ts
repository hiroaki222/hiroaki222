import { useCallback } from 'react'

/** Publishes the height of an element as a CSS variable, for what sticks below it. */
export const useHeightVariable = (name: `--${string}`) => useCallback((element: HTMLElement | null) => {
  if (!element) return
  const publish = () => document.documentElement.style.setProperty(name, `${element.offsetHeight}px`)
  publish()
  const observer = new ResizeObserver(publish)
  observer.observe(element)
  return () => observer.disconnect()
}, [name])
