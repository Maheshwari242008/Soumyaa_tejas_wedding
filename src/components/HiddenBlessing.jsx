import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function HiddenBlessing({ wedding }) {
  const [open, setOpen] = useState(false)
  return (
    <section className="section hidden-blessing" id="surprise">
      <div className="section-head" data-reveal>
        <h2>One more wish</h2>
        <p>Some blessings are kept folded until you ask.</p>
      </div>
      <div className="wish" data-reveal>
        <button className={`wish-seal ${open ? 'is-open' : ''}`} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="wish-letter">
          <Heart size={26} fill="currentColor" aria-hidden="true" />
          <span>{open ? 'Fold it away' : 'Tap to open'}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id="wish-letter" className="wish-letter" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.4 }}>
              <p>{wedding.hiddenMessage}</p>
              <p className="wish-sign">With love, {wedding.groom.name} &amp; {wedding.bride.name}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
