import { useId } from 'react'

// Rich, gradient-shaded illustrations for each function (look 3D: metallic gold,
// glossy highlights, soft inner shading). Pure SVG, so they stay tiny and sharp on every phone.

function Defs({ p }) {
  return (
    <defs>
      <linearGradient id={`${p}goldH`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a6118" /><stop offset=".3" stopColor="#f3d98a" /><stop offset=".5" stopColor="#fff6cf" />
        <stop offset=".72" stopColor="#d3a443" /><stop offset="1" stopColor="#7d5a17" />
      </linearGradient>
      <linearGradient id={`${p}goldV`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff1bd" /><stop offset=".45" stopColor="#e2b95a" /><stop offset="1" stopColor="#9a6f1f" />
      </linearGradient>
      <linearGradient id={`${p}red`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0647f" /><stop offset="1" stopColor="#a31f40" /></linearGradient>
      <linearGradient id={`${p}pink`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd3de" /><stop offset="1" stopColor="#ee8fa7" /></linearGradient>
      <linearGradient id={`${p}leaf`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b6e39c" /><stop offset="1" stopColor="#3b8a48" /></linearGradient>
      <linearGradient id={`${p}wood`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a15a" /><stop offset=".55" stopColor="#b8672b" /><stop offset="1" stopColor="#6e3513" /></linearGradient>
      <radialGradient id={`${p}coco`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#c9915a" /><stop offset="1" stopColor="#5a3416" /></radialGradient>
      <radialGradient id={`${p}turm`} cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#fff09a" /><stop offset=".55" stopColor="#f7bd1a" /><stop offset="1" stopColor="#d98a00" /></radialGradient>
      <radialGradient id={`${p}petal`} cx=".5" cy=".5" r=".7"><stop offset="0" stopColor="#ffd26b" /><stop offset=".7" stopColor="#f59a1f" /><stop offset="1" stopColor="#d9700f" /></radialGradient>
      <radialGradient id={`${p}heart`} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#ff8aa3" /><stop offset=".6" stopColor="#d3264c" /><stop offset="1" stopColor="#8f1236" /></radialGradient>
      <radialGradient id={`${p}cloth`} cx=".5" cy=".3" r=".8"><stop offset="0" stopColor="#ff7e98" /><stop offset="1" stopColor="#b22448" /></radialGradient>
    </defs>
  )
}

const Marigold = ({ p, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse key={i} cx="0" cy="-7" rx="3.6" ry="7.5" transform={`rotate(${i * 36})`} fill={`url(#${p}petal)`} stroke="#c8650c" strokeWidth=".5" />
    ))}
    <circle r="4.2" fill="#9a4a06" /><circle r="2.2" cx="-1" cy="-1" fill="#d98a30" />
  </g>
)

function Kalash({ p }) {
  const leaves = [-62, -32, 32, 62]
  return (
    <>
      <ellipse cx="60" cy="108" rx="26" ry="4.5" fill="#000" opacity=".18" />
      {leaves.map((a) => (
        <g key={a} transform={`translate(60 52) rotate(${a})`}>
          <path d="M0 0 C11 -10 11 -28 0 -40 C-11 -28 -11 -10 0 0Z" fill={`url(#${p}leaf)`} stroke="#2f7a3c" strokeWidth=".8" />
          <path d="M0 -3 V-34" stroke="#2f7a3c" strokeWidth=".8" opacity=".7" />
        </g>
      ))}
      <g transform="translate(60 52) rotate(0)">
        <path d="M0 0 C11 -10 11 -28 0 -42 C-11 -28 -11 -10 0 0Z" fill={`url(#${p}leaf)`} stroke="#2f7a3c" strokeWidth=".8" />
      </g>
      <circle cx="60" cy="36" r="13" fill={`url(#${p}coco)`} stroke="#3e230d" strokeWidth=".8" />
      <circle cx="55" cy="35" r="1.8" fill="#2e1a0a" /><circle cx="62" cy="33" r="1.8" fill="#2e1a0a" /><circle cx="59" cy="40" r="1.8" fill="#2e1a0a" />
      <path d="M52 27 C55 21 65 21 68 27" stroke="#e9c7a0" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".55" />
      <path d="M46 56 C46 52 74 52 74 56 L74 60 L46 60Z" fill={`url(#${p}goldH)`} />
      <ellipse cx="60" cy="52" rx="15" ry="4.2" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".8" />
      <ellipse cx="60" cy="52" rx="10.5" ry="2.4" fill="#6e4a10" />
      <path d="M46 60 C26 70 26 98 46 106 L74 106 C94 98 94 70 74 60Z" fill={`url(#${p}goldH)`} stroke="#8a6118" strokeWidth=".9" />
      <path d="M31 80 C46 90 74 90 89 80 L90 86 C74 97 46 97 30 86Z" fill={`url(#${p}cloth)`} />
      <path d="M31 80 C46 90 74 90 89 80" stroke="#ffe9a8" strokeWidth="1.4" fill="none" />
      {[40, 50, 60, 70, 80].map((x, i) => <circle key={x} cx={x} cy={[88, 91, 92, 91, 88][i]} r="1.5" fill="#ffe9a8" />)}
      <circle cx="60" cy="74" r="4.6" fill="#e0314f" stroke="#ffe9a8" strokeWidth="1.2" />
      <path d="M36 70 C33 80 34 92 40 100" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".45" />
    </>
  )
}

function Dholak({ p }) {
  return (
    <>
      <ellipse cx="60" cy="108" rx="34" ry="4.5" fill="#000" opacity=".18" />
      <path d="M26 82 Q60 112 94 82" stroke={`url(#${p}red)`} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <ellipse cx="94" cy="64" rx="8" ry="18" fill="#4a2410" stroke="#8a6118" strokeWidth="2.4" />
      <path d="M26 46 C42 38 78 38 94 46 L94 82 C78 90 42 90 26 82Z" fill={`url(#${p}wood)`} stroke="#5a2a0e" strokeWidth=".9" />
      <path d="M32 47 L40 85 L48 42 L56 88 L64 42 L72 88 L80 42 L88 82" stroke="#ffcf5a" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 47 L40 85 L48 42 L56 88 L64 42 L72 88 L80 42 L88 82" stroke="#d62f55" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 47 C25 58 25 72 28 82" stroke={`url(#${p}goldV)`} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M92 47 C95 58 95 72 92 82" stroke={`url(#${p}goldV)`} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M34 50 C48 44 72 44 86 50" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".35" />
      <ellipse cx="26" cy="64" rx="8" ry="18" fill="#fbeccc" stroke={`url(#${p}goldV)`} strokeWidth="2.6" />
      <ellipse cx="25" cy="64" rx="3.8" ry="9" fill="#2b1608" opacity=".8" />
      <ellipse cx="23.5" cy="58" rx="1.6" ry="4" fill="#fff" opacity=".7" />
      <g fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".6">
        <ellipse cx="86" cy="26" rx="5.2" ry="3.8" transform="rotate(-20 86 26)" /><path d="M90.6 24.6 V8 C98 9 99 16 97 20" fill="none" strokeWidth="2.2" stroke="#b8862f" strokeLinecap="round" />
        <ellipse cx="34" cy="24" rx="4.2" ry="3.1" transform="rotate(-20 34 24)" /><path d="M37.8 23 V10" fill="none" strokeWidth="2" stroke="#b8862f" strokeLinecap="round" />
      </g>
    </>
  )
}

function HaldiBowl({ p }) {
  return (
    <>
      <ellipse cx="60" cy="110" rx="32" ry="4.5" fill="#000" opacity=".18" />
      <g transform="translate(36 52) rotate(-58)"><path d="M0 0 C9 -8 9 -22 0 -32 C-9 -22 -9 -8 0 0Z" fill={`url(#${p}leaf)`} stroke="#2f7a3c" strokeWidth=".8" /></g>
      <g transform="translate(84 52) rotate(58)"><path d="M0 0 C9 -8 9 -22 0 -32 C-9 -22 -9 -8 0 0Z" fill={`url(#${p}leaf)`} stroke="#2f7a3c" strokeWidth=".8" /></g>
      <path d="M46 106 H74 L80 112 H40Z" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".8" />
      <path d="M18 66 H102 C102 92 84 108 60 108 C36 108 18 92 18 66Z" fill={`url(#${p}goldH)`} stroke="#8a6118" strokeWidth=".9" />
      <path d="M24 78 C40 88 80 88 96 78" stroke="#8a6118" strokeWidth="1.2" fill="none" opacity=".6" />
      <path d="M30 82 C40 100 56 104 60 104" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity=".45" />
      <ellipse cx="60" cy="66" rx="42" ry="9" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".9" />
      <ellipse cx="60" cy="66" rx="37" ry="6.4" fill="#a8741a" />
      <path d="M26 66 C30 40 90 40 94 66 C80 74 40 74 26 66Z" fill={`url(#${p}turm)`} stroke="#d98a00" strokeWidth=".8" />
      <path d="M38 56 C46 48 62 46 72 49" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".55" />
      <Marigold p={p} x={60} y={36} s={1.25} />
      <Marigold p={p} x={38} y={46} s={.7} />
      <Marigold p={p} x={82} y={46} s={.7} />
      <path d="M96 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff" opacity=".9" />
    </>
  )
}

function Mandap({ p }) {
  return (
    <>
      <ellipse cx="60" cy="112" rx="48" ry="4.5" fill="#000" opacity=".18" />
      <path d="M10 106 H110 L104 98 H16Z" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".8" />
      <path d="M6 110 H114 V106 H6Z" fill={`url(#${p}goldH)`} stroke="#8a6118" strokeWidth=".8" />
      <g opacity=".75">
        <rect x="42" y="50" width="6" height="48" fill={`url(#${p}goldH)`} /><rect x="72" y="50" width="6" height="48" fill={`url(#${p}goldH)`} />
      </g>
      <path d="M32 54 C34 76 46 80 48 98 H32Z" fill={`url(#${p}pink)`} opacity=".95" />
      <path d="M88 54 C86 76 74 80 72 98 H88Z" fill={`url(#${p}pink)`} opacity=".95" />
      <rect x="24" y="48" width="10" height="52" rx="2" fill={`url(#${p}goldH)`} stroke="#8a6118" strokeWidth=".8" />
      <rect x="86" y="48" width="10" height="52" rx="2" fill={`url(#${p}goldH)`} stroke="#8a6118" strokeWidth=".8" />
      <rect x="21" y="96" width="16" height="5" rx="1.5" fill={`url(#${p}goldV)`} /><rect x="83" y="96" width="16" height="5" rx="1.5" fill={`url(#${p}goldV)`} />
      <path d="M32 58 Q60 80 88 58" stroke="#f59a1f" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 6.5" fill="none" />
      <path d="M32 58 Q60 80 88 58" stroke="#ffd26b" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 6.5" fill="none" />
      <path d="M8 50 L60 16 L112 50Z" fill={`url(#${p}red)`} stroke="#8a6118" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 16 L112 50 L60 50Z" fill="#000" opacity=".12" />
      <path d="M22 44 L60 21" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".4" />
      <path d="M8 50 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q4 5 8 0 L112 50 L8 50Z" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".8" />
      <path d="M60 16 V8" stroke="#8a6118" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="7" r="4" fill={`url(#${p}goldV)`} stroke="#8a6118" strokeWidth=".8" />
      <path d="M60 94 C42 80 46 64 55 64 C58 64 60 67 60 70 C60 67 62 64 65 64 C74 64 78 80 60 94Z" fill={`url(#${p}heart)`} stroke="#ffe9a8" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M51 70 C52 67 55 66 57 67" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".75" />
    </>
  )
}

const ART = { poshamma: Kalash, sangeet: Dholak, haldi: HaldiBowl, wedding: Mandap }

export default function Icon3D({ kind }) {
  const p = useId().replace(/:/g, '')
  const Art = ART[kind]
  if (!Art) return null
  return (
    <svg viewBox="0 0 120 120" className="event-icon event-icon-3d" aria-hidden="true" focusable="false">
      <Defs p={p} />
      <Art p={p} />
    </svg>
  )
}
