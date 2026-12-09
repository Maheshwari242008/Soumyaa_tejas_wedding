import { useState } from 'react'
import { Heart } from 'lucide-react'
import SmartImg from './SmartImg.jsx'

function FamilyCard({ role, person }) {
  const [failed, setFailed] = useState(false)
  const photo = person.photo && !failed ? person.photo : ''
  return (
    <article className={`family-card ${photo ? 'has-photo' : ''}`}>
      {photo && (
        <div className="family-photo">
          <SmartImg src={photo} alt={`${person.name}’s parents, ${person.parents}`} loading="lazy" decoding="async" onFail={() => setFailed(true)} />
        </div>
      )}
      <p className="family-role">{role}</p>
      <h3>{person.parents}</h3>
      <p>Parents of <strong>{person.name}</strong></p>
    </article>
  )
}

export default function Family({ wedding }) {
  const { bride, groom } = wedding
  return (
    <section className="section family" id="family">
      <div className="section-head" data-reveal>
        <h2>Our families</h2>
        <p>With joy and gratitude, they welcome you to share in this celebration.</p>
      </div>
      <div className="family-grid" data-reveal>
        <FamilyCard role="The groom’s family" person={groom} />
        <div className="family-knot" aria-hidden="true"><Heart size={22} fill="currentColor" /></div>
        <FamilyCard role="The bride’s family" person={bride} />
      </div>
    </section>
  )
}