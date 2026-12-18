import { useEffect, useState } from 'react'
import { setLang, useLang } from '#/lang'
import { useCopy } from './copy'

const REFRESH_MS = 10_000

function Clock() {
  const lang = useLang()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), REFRESH_MS)
    return () => clearInterval(timer)
  }, [])
  return <time>{now.toLocaleString(lang, { month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' })}</time>
}

export function Menubar({ frontLabel }: { frontLabel?: string }) {
  const lang = useLang()
  const copy = useCopy()
  return (
    <div className="menubar glass">
      <strong>{frontLabel ?? 'hiroaki222.com'}</strong>
      <span><button type="button" onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}>{copy.otherLanguage}</button><Clock /></span>
    </div>
  )
}
