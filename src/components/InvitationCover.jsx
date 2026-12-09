import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Heart } from 'lucide-react'
import { Emblem, FloralCluster, MarigoldGarland } from './Florals.jsx'

export default function InvitationCover({ wedding, onOpen }) {
  const { bride, groom } = wedding
  // closed -> opening (3D envelope animation) -> done (overlay removed)
  const [env, setEnv] = useState('closed')

  useEffect(() => {
    if (env !== 'opening') return undefined
    const quick = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(() => setEnv('done'), quick ? 300 : 2500)
    return () => clearTimeout(id)
  }, [env])

  const openEnvelope = () => setEnv((s) => (s === 'closed' ? 'opening' : s))

  return (
    <motion.section
      className="cover"
      aria-label="Wedding invitation cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="cover-bg" aria-hidden="true">
        <FloralCluster className="fc fc-tl blurred" />
        <FloralCluster className="fc fc-tr blurred" />
        <FloralCluster className="fc fc-bl blurred" />
        <FloralCluster className="fc fc-br blurred" />
      </div>
      <MarigoldGarland className="cover-garland" />

      <div className="cover-stage" onClick={onOpen}>
        <div className="cover-arch">
          <span className="arch-line arch-line-outer" aria-hidden="true" />
          <span className="arch-line arch-line-inner" aria-hidden="true" />
          <div className="cover-content">
            <Emblem className="cover-emblem" />
            <p className="cover-kicker">Together with their families</p>
            <h1 className="cover-names">
              <span className="cover-name">{groom.name}</span>
              <span className="cover-parents">{groom.relation}</span>
              <span className="cover-amp" aria-hidden="true">&amp;</span>
              <span className="visually-hidden"> and </span>
              <span className="cover-name">{bride.name}</span>
              <span className="cover-parents">{bride.relation}</span>
            </h1>
            <p className="cover-request">Request the honour of your presence at their wedding celebration</p>
          </div>
        </div>

        <button className="cover-cue" onClick={(e) => { e.stopPropagation(); onOpen() }}>
          <span>Open invitation</span>
          <ArrowDown className="cue-arrow" size={22} aria-hidden="true" />
        </button>
      </div>

      {env !== 'done' && (
        <div className={`env-overlay ${env === 'opening' ? 'is-open' : ''}`} onClick={openEnvelope}>
          {[...Array(7)].map((_, i) => <span key={i} className={`env-sparkle s${i + 1}`} aria-hidden="true" />)}
          <div className="env-scene">
            <div className="env-float">
              <div className="envelope">
                <div className="env-back" />
                <div className="env-card">
                  <Emblem className="env-card-emblem" />
                  <p className="env-card-kicker">You are invited</p>
                  <p className="env-card-names">{groom.name} &amp; {bride.name}</p>
                  <p className="env-card-sub">to our wedding celebration</p>
                </div>
                <svg className="env-front" viewBox="0 0 340 232" preserveAspectRatio="none" aria-hidden="true">
                  <defs><linearGradient id="envF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1ef" /><stop offset="1" stopColor="#f7c9d4" /></linearGradient></defs>
                  <path d="M0 0 L170 128 L340 0 L340 232 L0 232Z" fill="url(#envF)" stroke="#b8924a" strokeWidth="1.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                </svg>
                <div className="env-flap">
                  <svg className="env-face" viewBox="0 0 340 128" preserveAspectRatio="none" aria-hidden="true">
                    <defs><linearGradient id="envFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbd3dc" /><stop offset="1" stopColor="#f2b2c2" /></linearGradient></defs>
                    <path d="M0 0 H340 L170 128Z" fill="url(#envFl)" stroke="#b8924a" strokeWidth="1.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                  </svg>
                  <svg className="env-face env-face-back" viewBox="0 0 340 128" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 0 H340 L170 128Z" fill="#f9dfe5" stroke="#b8924a" strokeWidth="1.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                  </svg>
                </div>
                <button className="env-seal" onClick={(e) => { e.stopPropagation(); openEnvelope() }} aria-label="Tap the seal to open the invitation" disabled={env !== 'closed'}>
                  <Heart size={22} fill="currentColor" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="env-shadow" aria-hidden="true" />
          </div>
          <p className="env-hint">Tap the seal to open</p>
        </div>
      )}
    </motion.section>
  )
}