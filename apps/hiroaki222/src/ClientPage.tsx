import { ClientOnly } from '@tanstack/react-router'
import { useEffect, type ReactNode } from 'react'
import { useLang } from './lang'

function WithDocumentLang({ children }: { children: ReactNode }) {
  const lang = useLang()
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return children
}

/** The language, the screen size and the wallpaper are known only in the browser, and the site is not meant for search results. */
export const ClientPage = ({ children }: { children: ReactNode }) => <ClientOnly><WithDocumentLang>{children}</WithDocumentLang></ClientOnly>
