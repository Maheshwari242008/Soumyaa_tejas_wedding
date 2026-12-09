import { useRef, useState } from 'react'
import SmartImg from './SmartImg.jsx'
import { EventIcon } from './Florals.jsx'
import { eventWeekday, monthName } from '../lib/dates.js'

function EventCard({ wedding, event, featured }) {
  const weekday = eventWeekday(wedding, event)
  const [failed, setFailed] = useState(false)
  const photo = event.image && !failed ? event.image : ''
  const orb = useRef(null)
  // Gentle 3D tilt that follows the finger / cursor over the card.
  const tilt = (e) => {
    const el = orb.current
    if (!el) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * 26).toFixed(1)}deg`)
    el.style.setProperty('--rx', `${(-y * 22).toFixed(1)}deg`)
  }
  const untilt = () => { orb.current?.style.setProperty('--ry', '0deg'); orb.current?.style.setProperty('--rx', '0deg') }
  return (
    <article className={`event-card ${featured ? 'event-card-main' : ''}`} data-reveal onPointerMove={tilt} onPointerLeave={untilt} onPointerUp={untilt}>
      <div className={`event-photo ${photo ? '' : 'is-icon'}`} ref={orb}>
        {photo ? (
          <>
            <SmartImg src={photo} alt={`${event.name} celebration`} loading="lazy" decoding="async" onFail={() => setFailed(true)} />
            <span className="event-chip"><EventIcon kind={event.kind} /></span>
          </>
        ) : (
          <>
            <span className="orb-ring" aria-hidden="true" />
            <span className="orb-gloss" aria-hidden="true" />
            <EventIcon kind={event.kind} />
            <i className="spark s1" aria-hidden="true" /><i className="spark s2" aria-hidden="true" /><i className="spark s3" aria-hidden="true" />
          </>
        )}
      </div>
      <div className="event-body">
        {featured && <p className="event-badge">The main celebration</p>}
        <p className="event-date">
          <span className="event-day">{event.day}</span>
          <span className="event-month">{monthName(event.month)}{wedding.year ? ` ${wedding.year}` : ''}</span>
        </p>
        {weekday && <p className="event-weekday">{weekday}</p>}
        <h3 className="event-name">{event.name}</h3>
        <p className="event-tagline">{event.tagline}</p>
        {event.time && (
          <p className="event-time">{event.time}{event.period ? ` · ${event.period}` : ''}</p>
        )}
        {featured && <p className="event-venue">{wedding.venue.name}</p>}
      </div>
    </article>
  )
}

export default function Events({ wedding }) {
  const side = wedding.events.filter((e) => e.id !== wedding.mainEventId)
  const main = wedding.events.find((e) => e.id === wedding.mainEventId)
  return (
    <section className="section events" id="events">
      <div className="section-head" data-reveal>
        <h2>Wedding celebrations</h2>
        <p>Four days of blessings, music and joy. Please be with us for each one.</p>
      </div>
      <div className="events-grid">
        {side.map((e) => <EventCard key={e.id} wedding={wedding} event={e} />)}
      </div>
      {main && <div className="events-main"><EventCard wedding={wedding} event={main} featured /></div>}
      {wedding.eventsNote && <p className="events-note" data-reveal>{wedding.eventsNote}</p>}
    </section>
  )
}