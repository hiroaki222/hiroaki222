import { useEffect, useState } from 'react'
import { useHeightVariable } from './useHeightVariable'

const TABS = [
  { id: 'statistics', label: 'Statistics' },
  { id: 'biography', label: 'Biography' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
]
/** How far below the top of the screen a section counts as being read. */
const READING_LINE = 120

function useSectionInView() {
  const [sectionId, setSectionId] = useState(TABS[0].id)
  useEffect(() => {
    const update = () => {
      const passed = TABS.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= READING_LINE)
      setSectionId((passed.at(-1) ?? TABS[0]).id)
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return sectionId
}

export function Tabs() {
  const sectionId = useSectionInView()
  return (
    <div className="tabbar" ref={useHeightVariable('--tabbar-h')}>
      <div className="tabbar-inner">
        <nav>{TABS.map(({ id, label }) => <a key={id} href={`#${id}`} className={id === sectionId ? 'active' : undefined}>{label}</a>)}</nav>
      </div>
    </div>
  )
}
