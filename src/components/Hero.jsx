import { useState } from 'react'
import SmartImg from './SmartImg.jsx'
import { ArrowDown, MapPin } from 'lucide-react'
import { FloralCluster, Lotus, MarigoldGarland } from './Florals.jsx'
import { eventLabel, eventWeekday, mainEvent, monthName } from '../lib/dates.js'

export default function Hero({ wedding, goTo }) {
  const main = mainEvent(wedding)
  const weekday = eventWeekday(wedding, main)
  const [photoFailed, setPhotoFailed] = useState(false)
  const photo = wedding.images.hero && !photoFailed ? wedding.images.hero : ''
  return (
    <section className="hero" id="home">
      <MarigoldGarland className="hero-garland" />
      <FloralCluster className="fc fc-tl" />
      <FloralCluster className="fc fc-br" />

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">With the blessings of our families</p>
          <h1 className="hero-names">
            <span className="hn hn-a">{wedding.groom.name}</span>
            <span className="hn-amp" aria-hidden="true">&amp;</span>
            <span className="visually-hidden"> and </span>
            <span className="hn hn-b">{wedding.bride.name}</span>
          </h1>
          <p className="hero-lede">Two hearts, two families, one beautiful beginning. We would be delighted to celebrate with you.</p>

          <dl className="hero-facts">
            <div><dt>Wedding day</dt><dd>{weekday ? `${weekday}, ` : ''}{eventLabel(wedding, main)}</dd></div>
            <div><dt>Venue</dt><dd>{wedding.venue.name}</dd></div>
          </dl>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => goTo('events')}>See the celebrations</button>
            <a className="btn btn-ghost" href={wedding.venue.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> Get directions</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-mandala" aria-hidden="true" />
          <div className="hero-arch">
            <span className="arch-line arch-line-outer" aria-hidden="true" />
            <span className="arch-line arch-line-inner" aria-hidden="true" />
            <div className="hero-arch-fill">
              {photo ? (
                <SmartImg className="hero-photo" src={photo} alt={`${wedding.groom.name} and ${wedding.bride.name}`} decoding="async" fetchPriority="high" onFail={() => setPhotoFailed(true)} />
              ) : (
                <>
                  <span className="hero-sun" />
                  <Lotus className="hero-lotus" />
                </>
              )}
            </div>
          </div>
          <div className="date-seal" aria-hidden="true">
            <span className="seal-day">{main.day}</span>
            <span className="seal-month">{monthName(main.month).slice(0, 3)}</span>
            {wedding.year && <span className="seal-year">{wedding.year}</span>}
          </div>
        </div>
      </div>

      <button className="scroll-cue" onClick={() => goTo('family')} aria-label="Scroll to the next section"><ArrowDown size={20} /></button>
    </section>
  )
}
