// Drawn example layouts for the service page portfolios, used until real
// project screenshots are supplied. No client names, logos or numbers.
// kind: browser | shop | phone | chat | report | social | book | box | flow | doc | audit

const INK = '#d9e1ea'
const SOFT = '#eef3f8'

const Bar = ({ x, y, w, h = 10, c = INK, r = 5 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />

function Frame({ children }) {
  return (
    <>
      <rect x="40" y="36" width="560" height="408" rx="18" fill="#fff" stroke="#e3e8ef" />
      <path d="M40 54a18 18 0 0 1 18-18h524a18 18 0 0 1 18 18v14H40z" fill="#f4f7fa" />
      {[64, 82, 100].map((cx) => (
        <circle key={cx} cx={cx} cy="52" r="5" fill={INK} />
      ))}
      <Bar x={130} y={46} w={300} h={12} c="#fff" r={6} />
      {children}
    </>
  )
}

function Phone({ x, y, children, w = 190, h = 380 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="28" fill="#1d2633" />
      <rect x="8" y="8" width={w - 16} height={h - 16} rx="22" fill="#fff" />
      <rect x={w / 2 - 28} y="14" width="56" height="8" rx="4" fill="#1d2633" />
      {children}
    </g>
  )
}

const KINDS = {
  browser: (c, label) => (
    <Frame>
      <rect x="40" y="68" width="560" height="170" fill={SOFT} />
      <text x="72" y="130" fontSize="26" fontWeight="700" fill="#12304a">{label}</text>
      <Bar x={72} y={150} w={260} />
      <Bar x={72} y={170} w={200} />
      <rect x="72" y="192" width="120" height="30" rx="15" fill={c} />
      <rect x="400" y="92" width="170" height="124" rx="14" fill={c} opacity="0.85" />
      {[72, 248, 424].map((x) => (
        <g key={x}>
          <rect x={x} y="262" width="148" height="150" rx="12" fill="#fff" stroke="#e3e8ef" />
          <circle cx={x + 30} cy="296" r="16" fill={c} opacity="0.9" />
          <Bar x={x + 18} y={328} w={100} />
          <Bar x={x + 18} y={348} w={112} c={SOFT} />
          <Bar x={x + 18} y={366} w={80} c={SOFT} />
        </g>
      ))}
    </Frame>
  ),
  shop: (c, label) => (
    <Frame>
      <text x="72" y="104" fontSize="22" fontWeight="700" fill="#12304a">{label}</text>
      <rect x="470" y="84" width="100" height="28" rx="14" fill={c} />
      {[0, 1, 2, 3].map((i) =>
        [0, 1].map((j) => {
          const x = 72 + i * 126
          const y = 132 + j * 150
          return (
            <g key={`${i}${j}`}>
              <rect x={x} y={y} width="112" height="136" rx="12" fill="#fff" stroke="#e3e8ef" />
              <rect x={x + 10} y={y + 10} width="92" height="70" rx="8" fill={(i + j) % 2 ? SOFT : c} opacity={(i + j) % 2 ? 1 : 0.8} />
              <Bar x={x + 10} y={y + 92} w={70} h={8} />
              <Bar x={x + 10} y={y + 108} w={40} h={10} c={c} />
            </g>
          )
        }),
      )}
    </Frame>
  ),
  phone: (c, label) => (
    <>
      <Phone x={120} y={50} c={c}>
        <rect x="8" y="30" width="174" height="120" fill={c} opacity="0.85" />
        <text x="24" y="180" fontSize="15" fontWeight="700" fill="#12304a">{label.slice(0, 18)}</text>
        {[200, 250, 300].map((y) => (
          <g key={y}>
            <rect x="22" y={y} width="146" height="38" rx="10" fill={SOFT} />
            <circle cx="42" cy={y + 19} r="10" fill={c} opacity="0.8" />
            <Bar x={60} y={y + 14} w={90} h={8} />
          </g>
        ))}
      </Phone>
      <Phone x={330} y={50} c={c}>
        <Bar x={24} y={44} w={110} h={12} c="#12304a" />
        {[0, 1].map((i) =>
          [0, 1].map((j) => (
            <rect key={`${i}${j}`} x={24 + i * 76} y={72 + j * 96} width="66" height="84" rx="12" fill={(i + j) % 2 ? SOFT : c} opacity={(i + j) % 2 ? 1 : 0.8} />
          )),
        )}
        <rect x="24" y="276" width="142" height="40" rx="20" fill={c} />
      </Phone>
    </>
  ),
  chat: (c, label) => (
    <>
      <Phone x={225} y={40} c={c} w={200} h={400}>
        <rect x="8" y="8" width="184" height="58" rx="22" fill={c} />
        <rect x="8" y="40" width="184" height="26" fill={c} />
        <circle cx="34" cy="44" r="12" fill="#fff" opacity="0.9" />
        <text x="54" y="49" fontSize="12" fontWeight="700" fill="#fff">{label.slice(0, 20)}</text>
        <rect x="20" y="84" width="120" height="40" rx="12" fill={SOFT} />
        <rect x="64" y="136" width="116" height="30" rx="12" fill={c} opacity="0.25" />
        <rect x="20" y="178" width="140" height="56" rx="12" fill={SOFT} />
        <rect x="80" y="246" width="100" height="30" rx="12" fill={c} opacity="0.25" />
        <rect x="20" y="288" width="110" height="40" rx="12" fill={SOFT} />
        <rect x="20" y="348" width="160" height="30" rx="15" fill="#fff" stroke="#e3e8ef" />
      </Phone>
      <rect x="70" y="120" width="130" height="44" rx="22" fill="#fff" stroke="#e3e8ef" />
      <circle cx="94" cy="142" r="10" fill={c} />
      <Bar x={112} y={137} w={70} />
      <rect x="450" y="300" width="130" height="44" rx="22" fill="#fff" stroke="#e3e8ef" />
      <circle cx="474" cy="322" r="10" fill={c} />
      <Bar x={492} y={317} w={70} />
    </>
  ),
  report: (c, label) => (
    <Frame>
      <text x="72" y="104" fontSize="22" fontWeight="700" fill="#12304a">{label}</text>
      {[72, 248, 424].map((x, i) => (
        <g key={x}>
          <rect x={x} y="124" width="148" height="70" rx="12" fill={SOFT} />
          <Bar x={x + 16} y={140} w={60} h={8} />
          <Bar x={x + 16} y={160} w={[90, 70, 100][i]} h={16} c={c} r={6} />
        </g>
      ))}
      <rect x="72" y="214" width="500" height="200" rx="12" fill="#fff" stroke="#e3e8ef" />
      {[40, 70, 60, 100, 90, 130, 150].map((h, i) => (
        <rect key={i} x={100 + i * 64} y={394 - h} width="34" height={h} rx="6" fill={c} opacity={0.35 + i * 0.09} />
      ))}
      <polyline points="117,360 181,330 245,340 309,300 373,305 437,268 501,240" fill="none" stroke="#12304a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  ),
  social: (c) => (
    <>
      {[0, 1, 2].map((i) =>
        [0, 1, 2].map((j) => {
          const x = 140 + i * 124
          const y = 52 + j * 124
          const k = (i + j * 3) % 3
          return (
            <g key={`${i}${j}`}>
              <rect x={x} y={y} width="112" height="112" rx="14" fill={k === 0 ? c : k === 1 ? SOFT : '#12304a'} opacity={k === 0 ? 0.85 : 1} />
              {k === 1 && <circle cx={x + 56} cy={y + 50} r="22" fill={c} opacity="0.6" />}
              {k !== 1 && <Bar x={x + 16} y={y + 72} w={70} h={10} c="#fff" />}
              {k === 2 && <path d={`M${x + 48} ${y + 30}l22 14-22 14z`} fill="#fff" />}
            </g>
          )
        }),
      )}
    </>
  ),
  book: (c, label) => (
    <>
      {[0, 1, 2].map((i) => {
        const x = 110 + i * 150
        const tones = [c, '#12304a', '#f4ede2']
        const dark = i < 2
        return (
          <g key={i} transform={`translate(${x} ${70 + (i === 1 ? -20 : 0)})`}>
            <rect width="130" height="200" rx="4" fill="#000" opacity="0.08" transform="translate(6 8)" />
            <rect width="130" height="200" rx="4" fill={tones[i]} />
            <rect width="10" height="200" fill="#000" opacity="0.12" />
            <circle cx="70" cy="80" r="30" fill="#fff" opacity={dark ? 0.2 : 0.7} />
            <Bar x={24} y={140} w={86} h={12} c={dark ? '#fff' : '#12304a'} r={3} />
            <Bar x={36} y={160} w={60} h={6} c={dark ? '#fff' : '#12304a'} r={3} />
          </g>
        )
      })}
      <text x="320" y="380" fontSize="20" fontWeight="700" fill="#12304a" textAnchor="middle">{label}</text>
    </>
  ),
  box: (c, label) => (
    <>
      <path d="M140 180l110-50 110 50v150l-110 50-110-50z" fill={c} opacity="0.9" />
      <path d="M140 180l110 50 110-50" fill="none" stroke="#fff" strokeWidth="3" opacity="0.7" />
      <path d="M250 230v150" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
      <path d="M250 230l110-50v150l-110 50z" fill="#000" opacity="0.12" />
      <path d="M400 150h90l14 230h-118z" fill="#12304a" />
      <rect x="410" y="200" width="74" height="60" rx="6" fill="#fff" opacity="0.9" />
      <circle cx="447" cy="300" r="20" fill={c} />
      <text x="320" y="430" fontSize="20" fontWeight="700" fill="#12304a" textAnchor="middle">{label}</text>
    </>
  ),
  flow: (c, label) => (
    <>
      <text x="320" y="70" fontSize="22" fontWeight="700" fill="#12304a" textAnchor="middle">{label}</text>
      <path d="M180 170h100M360 170h100M500 200v60M460 300H360M280 300H180" stroke={c} strokeWidth="4" strokeDasharray="8 8" fill="none" />
      {[
        [100, 130],
        [280, 130],
        [460, 130],
        [460, 260],
        [280, 260],
        [100, 260],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="80" height="80" rx="18" fill={i % 2 ? '#fff' : c} stroke="#e3e8ef" opacity={i % 2 ? 1 : 0.9} />
          <circle cx={x + 40} cy={y + 32} r="12" fill={i % 2 ? c : '#fff'} opacity="0.9" />
          <Bar x={x + 18} y={y + 54} w={44} h={8} c={i % 2 ? INK : '#fff'} />
        </g>
      ))}
      <rect x="220" y="380" width="200" height="40" rx="20" fill="#12304a" />
      <Bar x={250} y={395} w={140} c="#fff" />
    </>
  ),
  doc: (c, label) => (
    <Frame>
      <rect x="150" y="84" width="340" height="120" rx="12" fill={c} opacity="0.85" />
      <text x="150" y="236" fontSize="20" fontWeight="700" fill="#12304a">{label}</text>
      {[256, 276, 296].map((y, i) => (
        <Bar key={y} x={150} y={y} w={[340, 320, 260][i]} />
      ))}
      <Bar x={150} y={326} w={180} h={14} c="#12304a" />
      {[352, 372, 392].map((y, i) => (
        <Bar key={y} x={150} y={y} w={[340, 300, 220][i]} c={SOFT} />
      ))}
    </Frame>
  ),
  audit: (c, label) => (
    <>
      <Frame>
        <rect x="40" y="68" width="360" height="376" fill={SOFT} />
        <Bar x={70} y={100} w={220} h={18} c="#12304a" />
        <Bar x={70} y={130} w={280} />
        <rect x="70" y="160" width="300" height="120" rx="12" fill="#fff" />
        <rect x="70" y="300" width="140" height="110" rx="12" fill="#fff" />
        <rect x="230" y="300" width="140" height="110" rx="12" fill="#fff" />
        <circle cx="220" cy="220" r="44" fill="none" stroke={c} strokeWidth="4" />
        <circle cx="140" cy="355" r="34" fill="none" stroke="#f08a24" strokeWidth="4" />
        <text x="424" y="104" fontSize="16" fontWeight="700" fill="#12304a">{label.slice(0, 18)}</text>
        {[130, 180, 230, 280, 330].map((y, i) => (
          <g key={y}>
            <circle cx="436" cy={y + 8} r="10" fill={i < 3 ? c : '#f08a24'} />
            <Bar x={456} y={y + 3} w={110} />
            <Bar x={456} y={y + 20} w={80} h={6} c={SOFT} />
          </g>
        ))}
      </Frame>
    </>
  ),
}

export default function PortfolioMock({ kind, tone, label, alt }) {
  const draw = KINDS[kind] || KINDS.browser
  return (
    <svg viewBox="0 0 640 480" width="640" height="480" role="img" aria-label={alt} className="cd-mock">
      <rect width="640" height="480" fill="#f7f9fb" />
      {draw(tone, label)}
    </svg>
  )
}
