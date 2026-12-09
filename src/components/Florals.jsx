// Shared illustrated florals. Shapes are defined once in <SvgDefs/> and reused with <use>,
// which keeps the page light.

const rot = (n, step) => Array.from({ length: n }, (_, i) => i * step)

function Bloom({ id, fill }) {
  return (
    <g id={id}>
      {rot(5, 72).map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -4 C-20 -14 -22 -42 0 -50 C22 -42 20 -14 0 -4Z" fill={fill} stroke="#e7a9b8" strokeWidth=".8" />
          <path d="M0 -8 L0 -38" stroke="#e7a9b8" strokeWidth=".6" opacity=".6" />
        </g>
      ))}
      <circle r="7" fill="#f4c46a" />
      {rot(8, 45).map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 10} cy={Math.sin((a * Math.PI) / 180) * 10} r="1.6" fill="#d99a3a" />)}
    </g>
  )
}

export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="gPink" cx="50%" cy="25%" r="80%"><stop offset="0" stopColor="#fbd0da" /><stop offset="1" stopColor="#f2a9bc" /></radialGradient>
        <radialGradient id="gWhite" cx="50%" cy="25%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#fbe6ea" /></radialGradient>
        <radialGradient id="gMarigold" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#ffd56b" /><stop offset=".7" stopColor="#f6a932" /><stop offset="1" stopColor="#e4801a" /></radialGradient>
        <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd9a6" /><stop offset=".5" stopColor="#b8924a" /><stop offset="1" stopColor="#ecd9a6" /></linearGradient>

        <Bloom id="bloomPink" fill="url(#gPink)" />
        <Bloom id="bloomWhite" fill="url(#gWhite)" />

        <g id="marigold">
          {rot(14, 360 / 14).map((a) => <ellipse key={a} cx="0" cy="-12" rx="5.2" ry="11" transform={`rotate(${a})`} fill="url(#gMarigold)" stroke="#d9801a" strokeWidth=".5" />)}
          {rot(10, 36).map((a) => <ellipse key={a} cx="0" cy="-6" rx="3.8" ry="7" transform={`rotate(${a + 18})`} fill="#ffc24d" stroke="#d9801a" strokeWidth=".4" />)}
          <circle r="4" fill="#c9690b" />
        </g>

        <g id="leaf">
          <path d="M0 0 C16 -14 16 -42 0 -62 C-16 -42 -16 -14 0 0Z" fill="#a9c3a4" stroke="#86a681" strokeWidth=".8" />
          <path d="M0 -4 L0 -54" stroke="#86a681" strokeWidth=".8" />
        </g>

        <g id="bud">
          <path d="M0 0 C-10 -8 -10 -22 0 -30 C10 -22 10 -8 0 0Z" fill="url(#gPink)" stroke="#e7a9b8" strokeWidth=".7" />
          <path d="M0 0 C-4 6 -8 8 -12 8 M0 0 C4 6 8 8 12 8" stroke="#86a681" strokeWidth="1.2" fill="none" />
        </g>
      </defs>
    </svg>
  )
}

const use = (id, x, y, s = 1, r = 0) => <use key={`${id}-${x}-${y}-${s}-${r}`} href={`#${id}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />

// A corner cluster drawn for the top-left; flip it with CSS for other corners.
export function FloralCluster({ className = '' }) {
  return (
    <svg className={`floral-cluster ${className}`} viewBox="0 0 320 320" aria-hidden="true" focusable="false">
      {[[30, 30, 1.5, 120], [30, 30, 1.3, 150], [30, 30, 1.4, 95], [30, 30, 1.2, 60], [140, 20, 1, 100], [20, 140, 1, 170], [80, 20, 1.1, 130], [20, 80, 1.1, 150]].map(([x, y, s, r]) => use('leaf', x, y, s, r))}
      {use('bud', 215, 62, 1, 62)}
      {use('bud', 62, 215, 1, 150)}
      {use('bloomPink', 78, 74, 1.35, 12)}
      {use('bloomWhite', 160, 46, .95, -20)}
      {use('bloomWhite', 44, 160, .95, 30)}
      {use('bloomPink', 128, 132, .75, 40)}
      {use('bloomPink', 214, 104, .55, 10)}
      {use('bloomPink', 100, 218, .55, 70)}
      {use('bloomWhite', 24, 24, .6, 0)}
    </svg>
  )
}

// Marigold strands hanging from the top edge.
export function MarigoldGarland({ className = '' }) {
  const strands = [
    { x: 120, len: 70 }, { x: 260, len: 100 }, { x: 400, len: 62 }, { x: 540, len: 96 }, { x: 680, len: 70 },
    { x: 820, len: 100 }, { x: 960, len: 64 }, { x: 1080, len: 90 }
  ]
  const sag = (x) => 22 + 26 * Math.sin((x / 1200) * Math.PI * 6)
  const topBeads = Array.from({ length: 31 }, (_, i) => i * 40)
  return (
    <svg className={`marigold-garland ${className}`} viewBox="0 0 1200 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <path d={`M0 ${sag(0)} ${topBeads.map((x) => `L${x} ${sag(x)}`).join(' ')}`} stroke="#b8924a" strokeWidth="1.4" fill="none" />
      {topBeads.map((x) => use('marigold', x, sag(x), .5))}
      {strands.map((s, i) => {
        const y0 = sag(s.x)
        const beads = Math.floor(s.len / 20)
        return (
          <g className="strand" key={s.x} style={{ animationDelay: `${i * -0.7}s` }}>
            <line x1={s.x} y1={y0} x2={s.x} y2={y0 + s.len} stroke="#b8924a" strokeWidth="1" />
            {Array.from({ length: beads }, (_, k) => use(k % 3 === 2 ? 'bloomPink' : 'marigold', s.x, y0 + 14 + k * 20, k % 3 === 2 ? .2 : .42))}
            {use('marigold', s.x, y0 + s.len + 8, .6)}
          </g>
        )
      })}
    </svg>
  )
}

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 8) % 100,
  size: 10 + ((i * 7) % 10),
  dur: 14 + ((i * 5) % 11),
  delay: -((i * 3.1) % 16),
  drift: ((i % 2) * 2 - 1) * (30 + ((i * 11) % 50)),
  tone: i % 3
}))

export function PetalField() {
  return (
    <div className="petal-field" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span key={i} className={`petal petal-${p.tone}`} style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.3, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--drift': `${p.drift}px` }} />
      ))}
    </div>
  )
}

export function Lotus({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 120" aria-hidden="true" focusable="false">
      <g fill="url(#gPink)" stroke="#d98aa0" strokeWidth="1.2">
        <path d="M100 112 C70 100 60 60 100 14 C140 60 130 100 100 112Z" fill="url(#gWhite)" />
        <path d="M100 112 C62 108 34 80 40 44 C76 56 98 84 100 112Z" />
        <path d="M100 112 C138 108 166 80 160 44 C124 56 102 84 100 112Z" />
        <path d="M100 112 C54 114 14 100 8 70 C44 66 82 84 100 112Z" />
        <path d="M100 112 C146 114 186 100 192 70 C156 66 118 84 100 112Z" />
      </g>
      <path d="M20 114 C60 120 140 120 180 114" stroke="url(#gGold)" strokeWidth="2" fill="none" />
    </svg>
  )
}

// Small traditional emblem: lotus above a kalash-style ring.
export function Emblem({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g fill="none" stroke="url(#gGold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="29" />
        <circle cx="32" cy="32" r="25" strokeDasharray="1 3" />
        <path d="M32 14 C26 22 26 30 32 38 C38 30 38 22 32 14Z" />
        <path d="M32 38 C22 36 16 30 15 24 C22 24 29 29 32 38Z" />
        <path d="M32 38 C42 36 48 30 49 24 C42 24 35 29 32 38Z" />
        <path d="M20 44 C26 48 38 48 44 44" />
        <path d="M32 44 L32 50" />
      </g>
      <circle cx="32" cy="14" r="1.8" fill="#b8924a" />
    </svg>
  )
}

// Event icons (stroke style, inherit colour).
export function EventIcon({ kind }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 64 64" className="event-icon" aria-hidden="true" focusable="false">
      <g {...common}>
        {kind === 'poshamma' && (<>
          <path d="M22 28 C12 34 12 52 24 58 L40 58 C52 52 52 34 42 28" />
          <path d="M24 28 h16" /><ellipse cx="32" cy="26" rx="9" ry="3" />
          <circle cx="32" cy="17" r="5.5" />
          <path d="M26 22 C18 20 14 14 14 9 C20 10 25 14 26 22Z" /><path d="M38 22 C46 20 50 14 50 9 C44 10 39 14 38 22Z" />
          <path d="M22 40 C28 44 36 44 42 40" /><path d="M32 44 v6" />
        </>)}
        {kind === 'sangeet' && (<>
          <path d="M14 30 C22 24 42 24 50 30 L50 38 C42 44 22 44 14 38Z" />
          <ellipse cx="14" cy="34" rx="3.4" ry="5" /><ellipse cx="50" cy="34" rx="3.4" ry="5" />
          <path d="M22 27 L26 41 M30 26 L34 42 M38 27 L42 41 M26 41 L30 26 M34 42 L38 27" strokeWidth="1.1" />
          <path d="M44 14 v-8 l8 -2 v8" /><circle cx="42" cy="14" r="2.4" /><circle cx="50" cy="12" r="2.4" />
          <path d="M18 54 q14 4 28 0" />
        </>)}
        {kind === 'haldi' && (<>
          <path d="M10 36 h44 C54 50 44 58 32 58 S10 50 10 36Z" />
          <path d="M16 36 C16 24 48 24 48 36" />
          <path d="M24 30 C28 26 36 26 40 30" strokeWidth="1.1" />
          <circle cx="32" cy="14" r="3" /><circle cx="32" cy="8" r="2.2" /><circle cx="26" cy="12" r="2.2" /><circle cx="38" cy="12" r="2.2" /><circle cx="28" cy="18" r="2.2" /><circle cx="36" cy="18" r="2.2" />
          <path d="M44 22 C50 20 54 16 55 11 C49 12 45 16 44 22Z" />
        </>)}
        {kind === 'wedding' && (<>
          <path d="M8 24 L32 7 L56 24Z" /><path d="M14 24 v32 M50 24 v32 M24 24 v32 M40 24 v32" />
          <path d="M6 56 h52" /><path d="M14 30 q5 6 10 0 q8 6 16 0 q5 6 10 0" />
          <path d="M32 50 C24 44 24 38 28 38 C30 38 32 40 32 42 C32 40 34 38 36 38 C40 38 40 44 32 50Z" />
        </>)}
      </g>
    </svg>
  )
}
