import { useEffect, useState } from 'react'
import { JAPAN_FLAG } from './assets'
import { useHeightVariable } from './useHeightVariable'

const clockFormat = (timeZone?: string) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone })
const localFormat = clockFormat()
const japanFormat = clockFormat('Asia/Tokyo')

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(timer)
  }, [])
  return now
}

export function RaceStrip() {
  const now = useNow()
  return (
    <div className="race-strip" ref={useHeightVariable('--race-strip-h')}>
      <div className="race-strip-inner">
        <div>
          <div className="rs-top"><span>M2</span><span>|</span><span>2025 – 27</span></div>
          <a className="rs-gp" href="https://jaist.ac.jp/index.html" target="_blank" rel="noreferrer"><img className="rs-flag" src={JAPAN_FLAG} alt="Japan" /> <b>Nomi</b> <span className="chev">›</span></a>
        </div>
        <div className="rs-right">
          <div className="rs-clock"><span className="dot" aria-hidden /><span className="lbl">My time</span><b>{localFormat.format(now)}</b></div>
          <div className="rs-clock"><span className="lbl">JST</span><b>{japanFormat.format(now)}</b></div>
        </div>
      </div>
    </div>
  )
}
