import { ArrowUp } from 'lucide-react'
import { FloralCluster, MarigoldGarland } from './Florals.jsx'

export default function Closing({ wedding, goTo }) {
  return (
    <section className="closing" id="closing">
      <MarigoldGarland className="closing-garland" />
      <FloralCluster className="fc fc-bl" />
      <FloralCluster className="fc fc-br" />
      <div className="closing-inner" data-reveal>
        <p className="closing-kicker">With love and gratitude</p>
        <p className="closing-names">{wedding.groom.name} <i>&amp;</i> {wedding.bride.name}</p>
        <p className="closing-line">Our story is even more beautiful with you in it.</p>
        <button className="btn btn-ghost" onClick={() => goTo('home')}><ArrowUp size={16} aria-hidden="true" /> Back to the top</button>
      </div>
    </section>
  )
}
