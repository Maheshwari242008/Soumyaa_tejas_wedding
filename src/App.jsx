import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { wedding } from './config/wedding.js'
import { PetalField, SvgDefs } from './components/Florals.jsx'
import InvitationCover from './components/InvitationCover.jsx'
import Hero from './components/Hero.jsx'
import Family from './components/Family.jsx'
import Events from './components/Events.jsx'
import Venue from './components/Venue.jsx'
import StoryCarousel from './components/StoryCarousel.jsx'
import ScratchReveal from './components/ScratchReveal.jsx'
import WeddingCountdown from './components/WeddingCountdown.jsx'
import Blessing from './components/Blessing.jsx'
import HiddenBlessing from './components/HiddenBlessing.jsx'
import Closing from './components/Closing.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

const NAV = [['Celebrations', 'events'], ['Venue', 'venue'], ['Our story', 'story'], ['Countdown', 'countdown'], ['Blessing', 'blessing']]

export default function App() {
  const [opened, setOpened] = useState(false)
  const [menu, setMenu] = useState(false)

  // Download every photo while the guest is still on the envelope, so nothing pops in late
  // (or fails) once the invitation opens. Each image is retried a few times.
  useEffect(() => {
    const urls = [wedding.images.hero, ...wedding.images.gallery, wedding.bride.photo, wedding.groom.photo].filter(Boolean)
    const load = (src, n = 0) => {
      const im = new Image()
      im.onerror = () => { if (n < 3) setTimeout(() => load(src, n + 1), 700 * (n + 1)) }
      im.src = src
    }
    urls.forEach((u) => load(u))
  }, [])

  // Keep the page still while the cover is showing.
  useEffect(() => {
    document.body.classList.toggle('is-locked', !opened)
    return () => document.body.classList.remove('is-locked')
  }, [opened])

  // Scroll reveals (skipped entirely for reduced motion).
  useEffect(() => {
    if (!opened) return undefined
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return undefined }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [opened])

  useEffect(() => {
    if (!menu) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const open = useCallback(() => { setOpened(true); window.scrollTo(0, 0) }, [])
  const goTo = useCallback((id) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    setMenu(false)
  }, [])

  return (
    <div className="site">
      <SvgDefs />
      <AnimatePresence>{!opened && <InvitationCover key="cover" wedding={wedding} onOpen={open} />}</AnimatePresence>

      {opened && (
        <motion.div className="invitation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
          <PetalField />
          <header className="topbar">
            <button className="brand" onClick={() => goTo('home')} aria-label="Back to the top">T<span>&amp;</span>S</button>
            <nav id="site-nav" className={menu ? 'is-open' : ''} aria-label="Main">
              {NAV.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}</button>)}
            </nav>
            <button className="menu-btn" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="site-nav" aria-label={menu ? 'Close menu' : 'Open menu'}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
          </header>

          <main>
            <Hero wedding={wedding} goTo={goTo} />
            <Family wedding={wedding} />
            <Events wedding={wedding} />
            <Venue wedding={wedding} />
            <StoryCarousel wedding={wedding} />
            <ScratchReveal wedding={wedding} />
            <WeddingCountdown wedding={wedding} />
            <Blessing wedding={wedding} />
            <HiddenBlessing wedding={wedding} />
            <Closing wedding={wedding} goTo={goTo} />
          </main>

          <footer className="footer">Made with love for {wedding.groom.name} &amp; {wedding.bride.name}</footer>
          <MusicPlayer src={wedding.musicPath} enabled={opened} />
        </motion.div>
      )}
    </div>
  )
}
