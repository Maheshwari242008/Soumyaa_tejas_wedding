import { Heart } from 'lucide-react'

export default function Family({ wedding }) {
  const { bride, groom } = wedding
  return (
    <section className="section family" id="family">
      <div className="section-head" data-reveal>
        <h2>Our families</h2>
        <p>With joy and gratitude, they welcome you to share in this celebration.</p>
      </div>
      <div className="family-grid" data-reveal>
        <article className="family-card">
          <p className="family-role">The groom’s family</p>
          <h3>{groom.parents}</h3>
          <p>Parents of <strong>{groom.name}</strong></p>
        </article>
        <div className="family-knot" aria-hidden="true"><Heart size={22} fill="currentColor" /></div>
        <article className="family-card">
          <p className="family-role">The bride’s family</p>
          <h3>{bride.parents}</h3>
          <p>Parents of <strong>{bride.name}</strong></p>
        </article>
      </div>
    </section>
  )
}
