import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Emblem, FloralCluster, MarigoldGarland } from './Florals.jsx'

export default function InvitationCover({ wedding, onOpen }) {
  const { bride, groom } = wedding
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
    </motion.section>
  )
}
