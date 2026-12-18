import { useEffect, type ReactNode } from 'react'
import { InfoFooter } from './InfoFooter'
import { TopNav } from './TopNav'

/** The sections do not exist yet when the browser looks for the anchor, because the page is drawn on the client. */
function useInitialAnchor() {
  useEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView() }, [])
}

export function F1Page({ lead, children }: { lead?: ReactNode; children: ReactNode }) {
  useInitialAnchor()
  return <><TopNav />{lead}<main className="page-main">{children}</main><InfoFooter /></>
}
