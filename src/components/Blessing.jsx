import { Lotus } from './Florals.jsx'

export default function Blessing({ wedding }) {
  return (
    <section className="section blessing" id="blessing">
      <div className="blessing-card" data-reveal>
        <Lotus className="blessing-lotus" />
        <h2>With our blessings</h2>
        <blockquote>{wedding.blessing}</blockquote>
        <p className="blessing-sign">{wedding.groom.parents} &nbsp;·&nbsp; {wedding.bride.parents}</p>
      </div>
    </section>
  )
}
