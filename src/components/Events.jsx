import { useState } from 'react'
import { EventIcon } from './Florals.jsx'
import { eventWeekday, monthName } from '../lib/dates.js'

function EventCard({ wedding, event, featured }) {
  const weekday = eventWeekday(wedding, event)
  const [failed, setFailed] = useState(false)
  const photo = event.image && !failed ? event.image : ''
  return (
    <article className={`event-card ${featured ? 'event-card-main' : ''}`} data-reveal>
      <div className="event-photo">
        {photo ? (
          <>
            <img src={photo} alt={`${event.name} celebration`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
            <span className="event-chip"><EventIcon kind={event.kind} /></span>
          </>
        ) : (
          <EventIcon kind={event.kind} />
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