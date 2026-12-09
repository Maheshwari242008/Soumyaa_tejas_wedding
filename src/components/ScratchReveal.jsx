import { useEffect, useRef, useState } from 'react'
import { CalendarPlus, RotateCcw, Sparkles } from 'lucide-react'
import { buildICS, eventLabel, eventWeekday, hasYear, mainEvent } from '../lib/dates.js'

export default function ScratchReveal({ wedding }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const moves = useRef(0)
  const [revealed, setRevealed] = useState(false)
  const main = mainEvent(wedding)
  const canCalendar = hasYear(wedding)

  // Paint the foil whenever the card is (re)covered.
  useEffect(() => {
    if (revealed) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const paint = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const g = ctx.createLinearGradient(0, 0, rect.width, rect.height)
      g.addColorStop(0, '#f6e3b0'); g.addColorStop(.35, '#d9b46a'); g.addColorStop(.6, '#f3dc9c'); g.addColorStop(1, '#c79a4e')
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = g; ctx.fillRect(0, 0, rect.width, rect.height)
      ctx.strokeStyle = 'rgba(255,250,230,.55)'; ctx.lineWidth = 1
      for (let x = -rect.height; x < rect.width; x += 16) { ctx.beginPath(); ctx.moveTo(x, rect.height); ctx.lineTo(x + rect.height, 0); ctx.stroke() }
    }
    paint()
    window.addEventListener('resize', paint)
    return () => window.removeEventListener('resize', paint)
  }, [revealed])

  const scratch = (e) => {
    if (!drawing.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const rect = canvas.getBoundingClientRect()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath(); ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 24, 0, Math.PI * 2); ctx.fill()
    moves.current += 1
    if (moves.current % 8 !== 0) return
    // Sample a coarse grid instead of every pixel.
    const { width, height } = canvas
    const data = ctx.getImageData(0, 0, width, height).data
    let clear = 0, total = 0
    for (let y = 0; y < height; y += 12) for (let x = 0; x < width; x += 12) { total++; if (data[(y * width + x) * 4 + 3] < 40) clear++ }
    if (clear / total > 0.45) setRevealed(true)
  }

  const addToCalendar = () => {
    const ics = buildICS(wedding, main)
    if (!ics) return
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
    const a = document.createElement('a'); a.href = url; a.download = 'tejas-soumya-wedding.ics'; a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const weekday = eventWeekday(wedding, main)
  return (
    <section className="section scratch" id="reveal">
      <div className="section-head" data-reveal>
        <h2>A little golden secret</h2>
        <p>Scratch the foil to reveal the day we say “I do”.</p>
      </div>

      <div className="scratch-card" data-reveal>
        <div className="scratch-under">
          <p className="under-label">Save the date</p>
          {weekday && <p className="under-weekday">{weekday}</p>}
          <p className="under-date">{eventLabel(wedding, main)}</p>
          <p className="under-venue">{wedding.venue.name}</p>
          {wedding.venue.address && <p className="under-address">{wedding.venue.address}</p>}
        </div>
        {!revealed && (
          <div className="scratch-foil">
            <canvas
              ref={canvasRef}
              aria-label="Gold foil. Scratch with your finger or mouse to reveal the wedding date."
              onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e) }}
              onPointerMove={scratch}
              onPointerUp={() => { drawing.current = false }}
              onPointerCancel={() => { drawing.current = false }}
            />
            <div className="foil-hint" aria-hidden="true"><Sparkles size={22} /><strong>Scratch here</strong></div>
          </div>
        )}
      </div>

      <div className="scratch-actions">
        {!revealed ? (
          <button className="btn btn-ghost" onClick={() => setRevealed(true)}><Sparkles size={16} aria-hidden="true" /> Reveal the date</button>
        ) : (
          <>
            {canCalendar && <button className="btn btn-primary" onClick={addToCalendar}><CalendarPlus size={16} aria-hidden="true" /> Add to calendar</button>}
            <button className="btn btn-ghost" onClick={() => { moves.current = 0; setRevealed(false) }}><RotateCcw size={16} aria-hidden="true" /> Cover it again</button>
          </>
        )}
      </div>
    </section>
  )
}
