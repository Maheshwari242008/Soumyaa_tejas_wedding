import { useEffect, useState } from 'react'
import { eventISO, mainEvent } from '../lib/dates.js'

function remaining(target, now) {
  const diff = target - now
  if (diff <= 0) return null
  return { Days: Math.floor(diff / 86400000), Hours: Math.floor((diff % 86400000) / 3600000), Minutes: Math.floor((diff % 3600000) / 60000), Seconds: Math.floor((diff % 60000) / 1000) }
}

export default function WeddingCountdown({ wedding }) {
  const [now, setNow] = useState(() => Date.now())
  const iso = eventISO(wedding, mainEvent(wedding))
  const target = iso ? new Date(iso).getTime() : NaN
  const valid = Number.isFinite(target)

  useEffect(() => {
    if (!valid) return undefined
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [valid])

  const left = valid ? remaining(target, now) : null
  return (
    <section className="section countdown" id="countdown">
      <div className="section-head" data-reveal>
        <h2>Counting down to forever</h2>
      </div>
      {!valid ? (
        <p className="count-message" data-reveal>The countdown begins as soon as our wedding year is confirmed.</p>
      ) : left ? (
        <div className="count-grid" data-reveal role="timer" aria-label="Time remaining until the wedding">
          {Object.entries(left).map(([label, value]) => (
            <div className="count-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
          ))}
        </div>
      ) : (
        <p className="count-message" data-reveal>{now - target < 86400000 ? 'Today is the day. Thank you for celebrating with us.' : wedding.postWeddingMessage}</p>
      )}
    </section>
  )
}
