import { useState } from 'react'
import { Check, Copy, Navigation } from 'lucide-react'

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  return new Promise((resolve, reject) => {
    try {
      const t = document.createElement('textarea')
      t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'
      document.body.appendChild(t); t.select()
      const ok = document.execCommand('copy'); document.body.removeChild(t)
      ok ? resolve() : reject(new Error('copy failed'))
    } catch (err) { reject(err) }
  })
}

function MapPreview() {
  return (
    <svg viewBox="0 0 400 300" className="map-art" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill="#f6e9e4" />
      <g fill="#efd9d5"><rect x="20" y="20" width="110" height="70" rx="8" /><rect x="150" y="20" width="90" height="70" rx="8" /><rect x="270" y="20" width="110" height="70" rx="8" /><rect x="20" y="130" width="70" height="80" rx="8" /><rect x="110" y="130" width="130" height="80" rx="8" /><rect x="290" y="130" width="90" height="80" rx="8" /><rect x="20" y="240" width="140" height="44" rx="8" /><rect x="190" y="240" width="190" height="44" rx="8" /></g>
      <path d="M0 110 H400 M250 0 V300 M130 0 V300" stroke="#fff" strokeWidth="14" />
      <path d="M0 220 C120 200 240 240 400 200" stroke="#fff" strokeWidth="10" fill="none" />
      <path d="M40 300 C90 240 160 160 330 60" stroke="#e8d3a2" strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" fill="none" />
      <g transform="translate(250 98)">
        <ellipse cx="0" cy="38" rx="16" ry="5" fill="#b4506b" opacity=".25" />
        <path d="M0 36 C-22 8 -22 -22 0 -22 C22 -22 22 8 0 36Z" fill="#b4506b" />
        <circle cx="0" cy="-6" r="8" fill="#fffaf4" />
      </g>
    </svg>
  )
}

export default function Venue({ wedding }) {
  const { venue } = wedding
  const [state, setState] = useState('idle') // idle | copied | failed
  const toCopy = venue.address ? `${venue.name}, ${venue.address}` : `${venue.name} – ${venue.mapsUrl}`
  const onCopy = async () => {
    try { await copyText(toCopy); setState('copied') } catch { setState('failed') }
    setTimeout(() => setState('idle'), 2400)
  }
  return (
    <section className="section venue" id="venue">
      <div className="venue-grid">
        <div className="venue-copy" data-reveal>
          <p className="section-kicker">The wedding venue</p>
          <h2>Join us at</h2>
          <p className="venue-name">{venue.name}</p>
          {venue.address && <address className="venue-address">{venue.address}</address>}
          <div className="venue-actions">
            <a className="btn btn-primary" href={venue.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true" /> Get directions</a>
            <button className="btn btn-ghost" onClick={onCopy}>
              {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {state === 'copied' ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="visually-hidden" role="status" aria-live="polite">{state === 'copied' ? 'Venue details copied to clipboard' : state === 'failed' ? 'Could not copy' : ''}</p>
          {state === 'failed' && <p className="venue-hint">Copying is not available in this browser.</p>}
        </div>
        <div className="venue-map" data-reveal>
          {venue.mapEmbedUrl ? (
            <iframe title={`Map showing ${venue.name}`} src={venue.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="map-link" aria-label={`Open ${venue.name} in Google Maps`}>
              <MapPreview />
              <span className="map-chip">Open in Google Maps</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
