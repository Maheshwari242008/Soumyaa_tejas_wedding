import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, VolumeX } from 'lucide-react'

export default function MusicPlayer({ src, enabled }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const a = audio.current
    if (!a) return undefined
    a.volume = 0.45
    const fail = () => { setError(true); setPlaying(false) }
    a.addEventListener('error', fail)
    return () => a.removeEventListener('error', fail)
  }, [enabled])

  const toggle = async () => {
    const a = audio.current
    if (!a || error) return
    if (playing) { a.pause(); setPlaying(false); return }
    try { await a.play(); setPlaying(true) } catch { setError(true); setPlaying(false) }
  }

  if (!enabled) return null
  const label = error ? 'Music unavailable' : playing ? 'Pause music' : 'Play music'
  return (
    <>
      <audio ref={audio} src={src} preload="none" loop />
      <button className={`music ${playing ? 'is-playing' : ''}`} onClick={toggle} aria-label={label} aria-pressed={playing} title={error ? 'Add public/music/wedding.mp3 to enable music' : label}>
        {error ? <VolumeX size={20} /> : playing ? <Pause size={20} /> : <Music2 size={20} />}
        {playing && <span className="music-bars" aria-hidden="true"><i /><i /><i /></span>}
      </button>
    </>
  )
}
