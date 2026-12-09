import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { FloralCluster } from './Florals.jsx'
import SmartImg from './SmartImg.jsx'

export default function StoryCarousel({ wedding }) {
  const slides = wedding.images.gallery.map((src, i) => ({ src, caption: wedding.captions?.[i] || '' }))
  const n = slides.length
  const [index, setIndex] = useState(0)
  const [drag, setDrag] = useState(0)
  const [broken, setBroken] = useState({})
  const startX = useRef(null)
  const moved = useRef(false)

  const go = (d) => setIndex((v) => (v + d + n) % n)
  const half = Math.floor(n / 2)
  const diffOf = (k) => ((k - index + n + half) % n) - half

  const down = (e) => { startX.current = e.clientX; moved.current = false; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const move = (e) => {
    if (startX.current == null) return
    const dx = e.clientX - startX.current
    if (Math.abs(dx) > 6) moved.current = true
    setDrag(dx)
  }
  const up = () => {
    if (startX.current == null) return
    if (Math.abs(drag) > 48) go(drag < 0 ? 1 : -1)
    startX.current = null; setDrag(0)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  if (!n) return null
  return (
    <section className="section story" id="story">
      <FloralCluster className="fc fc-tr story-flora" />
      <div className="section-head" data-reveal>
        <h2>Our story</h2>
        <p className="script-line">Two hearts, one journey</p>
      </div>

      <div className="carousel" data-reveal>
        <div
          className={`carousel-stage ${drag ? 'is-dragging' : ''}`}
          role="group"
          aria-roledescription="carousel"
          aria-label="Photos of Tejas and Soumya"
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          {slides.map((s, k) => {
            const d = diffOf(k)
            const visible = Math.abs(d) <= 1
            const style = visible
              ? { transform: `translateX(calc(${d * 62}% + ${d === 0 ? drag : drag * 0.35}px)) scale(${d === 0 ? 1 : 0.82}) rotate(${d * 2.5}deg)`, zIndex: 3 - Math.abs(d), opacity: d === 0 ? 1 : 0.55, filter: d === 0 ? 'none' : 'blur(2.5px)' }
              : { transform: 'translateX(0) scale(.7)', opacity: 0, zIndex: 0, pointerEvents: 'none' }
            return (
              <figure
                key={s.src}
                className={`slide ${d === 0 ? 'is-active' : ''}`}
                style={style}
                aria-hidden={d !== 0}
                onClick={() => { if (!moved.current && d !== 0 && visible) go(d) }}
              >
                {broken[s.src] ? (
                  <div className="slide-fallback" aria-hidden="true"><span>T</span><i>&amp;</i><span>S</span></div>
                ) : (
                  <SmartImg src={s.src} alt={d === 0 ? `${s.caption || 'Tejas and Soumya'} – photo ${k + 1} of ${n}` : ''} draggable="false" loading={k === 0 ? 'eager' : 'lazy'} decoding="async" onFail={() => setBroken((b) => ({ ...b, [s.src]: true }))} />
                )}
              </figure>
            )
          })}
        </div>

        <button className="car-btn car-prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={22} /></button>
        <button className="car-btn car-next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={22} /></button>
      </div>

      <p className="car-caption" aria-live="polite">{slides[index].caption}</p>
      <div className="car-dots" role="tablist" aria-label="Choose a photo">
        {slides.map((s, k) => (
          <button key={s.src} role="tab" aria-selected={k === index} aria-label={`Photo ${k + 1}`} className={k === index ? 'on' : ''} onClick={() => setIndex(k)} />
        ))}
      </div>
    </section>
  )
}
