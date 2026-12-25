// Christmas trim drawn over the header logo: a Santa hat on the mark and a
// string of lights under the name. Turned on and off with CHRISTMAS_LOGO in
// src/data/site.js. Coordinates match the 152x34 logo; the hat rises above it.
const WIRE = [
  { x: 46, y: 32.2, color: '#d62839' },
  { x: 58, y: 34, color: '#f4b400' },
  { x: 70, y: 32.2, color: '#1b8a4b' },
  { x: 82, y: 32.2, color: '#1fa4dd' },
  { x: 94, y: 34, color: '#d62839' },
  { x: 106, y: 32.2, color: '#f4b400' },
  { x: 118, y: 32.2, color: '#1b8a4b' },
  { x: 130, y: 34, color: '#1fa4dd' },
  { x: 142, y: 32.2, color: '#d62839' },
]

export default function ChristmasTrim() {
  return (
    <svg className="wordmark__festive" viewBox="0 -16 156 58" width="156" height="58" aria-hidden="true" focusable="false">
      <path d="M40 31Q58 36.5 76 31Q94 36.5 112 31Q130 36.5 148 31" fill="none" stroke="#2f5d46" strokeWidth="0.9" strokeLinecap="round" />
      {WIRE.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <rect x="-1" y="0" width="2" height="1.6" fill="#2f5d46" />
          <ellipse cx="0" cy="3.6" rx="1.7" ry="2.4" fill={b.color} />
        </g>
      ))}
      <g transform="rotate(-8 17 4)">
        <path d="M7 3C8.5-6 13-12.5 19-12.5C25.5-12.5 30-8 32.5-1.5L29.3-.4C28-3.2 26.4-5 24.6-5.8C25.8-3 26.6 0 27 3Z" fill="#d62839" />
        <path d="M24.6-5.8C23-6.6 21.4-6.6 20-6C22-4 23.4-.6 24 3L27 3C26.6 0 25.8-3 24.6-5.8Z" fill="#a91d2c" />
        <circle cx="31.4" cy="0.8" r="3" fill="#fff" stroke="#b9c9d6" strokeWidth="0.7" />
        <rect x="4.5" y="1.4" width="25" height="5.8" rx="2.9" fill="#fff" stroke="#b9c9d6" strokeWidth="0.7" />
      </g>
    </svg>
  )
}
