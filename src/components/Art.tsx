// Small hand-drawn style illustrations in the brown palette. Decorative only.
import type { Card } from '@/data/projects'

const ink = '#2B1810'
const chestnut = '#7A4B2A'
const caramel = '#C99A6B'
const latte = '#E5CDB3'
const cream = '#FFF9F2'
const milk = '#F7EEE4'

const Label = ({ x, y, w, fill, text, color, tilt }: { x: number; y: number; w: number; fill: string; text: string; color: string; tilt: number }) => (
  <g transform={`rotate(${tilt} ${x + w / 2} ${y + 17})`}>
    <rect x={x} y={y} width={w} height={34} rx={17} fill={fill} />
    <circle cx={x + 18} cy={y + 17} r={5} fill={color} />
    <text x={x + 30} y={y + 22} fontSize={15} fontWeight={700} fill={color} style={{ fontFamily: 'var(--f-body)' }}>{text}</text>
  </g>
)

const art: Record<Card['art'], React.ReactNode> = {
  labels: (
    <>
      <Label x={52} y={36} w={90} fill={chestnut} color={milk} text="bug" tilt={-7} />
      <Label x={176} y={28} w={120} fill={cream} color={ink} text="feature" tilt={6} />
      <Label x={96} y={90} w={146} fill={caramel} color={ink} text="high priority" tilt={4} />
      <Label x={38} y={132} w={104} fill={cream} color={ink} text="docs" tilt={5} />
      <Label x={172} y={134} w={140} fill={latte} color={ink} text="needs review" tilt={-6} />
    </>
  ),
  chat: (
    <>
      <path d="M46 34h150a20 20 0 0 1 20 20v18a20 20 0 0 1-20 20H86l-30 20 6-22a20 20 0 0 1-36-18V54a20 20 0 0 1 20-20z" fill={cream} />
      <rect x={52} y={52} width={130} height={9} rx={4.5} fill={latte} />
      <rect x={52} y={70} width={86} height={9} rx={4.5} fill={latte} />
      <path d="M164 90h130a20 20 0 0 1 20 20v18a20 20 0 0 1-12 18l6 22-32-20H164a20 20 0 0 1-20-20v-18a20 20 0 0 1 20-20z" fill={chestnut} />
      <rect x={168} y={108} width={120} height={9} rx={4.5} fill={milk} />
      <rect x={168} y={126} width={70} height={9} rx={4.5} fill={milk} />
    </>
  ),
  bars: (
    <>
      {[[34, 248, chestnut], [70, 190, caramel], [106, 138, chestnut], [142, 86, caramel]].map(([y, w, f]) => (
        <g key={y as number}>
          <rect x={46} y={y as number} width={268} height={20} rx={10} fill={cream} />
          <rect x={46} y={y as number} width={w as number} height={20} rx={10} fill={f as string} />
        </g>
      ))}
    </>
  ),
  flow: (
    <>
      {[20, 138, 256].map((x) => <rect key={x} x={x} y={58} width={84} height={84} rx={20} fill={cream} />)}
      {/* form */}
      <rect x={44} y={78} width={36} height={44} rx={5} fill="none" stroke={chestnut} strokeWidth={4} />
      <path d="M52 90h20M52 100h20M52 110h12" stroke={chestnut} strokeWidth={4} strokeLinecap="round" />
      {/* box */}
      <path d="M180 78l24 11v26l-24 11-24-11V89z M156 89l24 11 24-11 M180 100v26" fill="none" stroke={chestnut} strokeWidth={4} strokeLinejoin="round" />
      {/* email */}
      <rect x={276} y={84} width={44} height={32} rx={5} fill="none" stroke={chestnut} strokeWidth={4} />
      <path d="M278 88l20 15 20-15" fill="none" stroke={chestnut} strokeWidth={4} strokeLinejoin="round" />
      {/* arrows */}
      {[110, 228].map((x) => (
        <path key={x} d={`M${x} 100h20 M${x + 13} 92l8 8-8 8`} fill="none" stroke={ink} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </>
  ),
  plan: (
    <>
      <rect x={70} y={24} width={220} height={154} rx={20} fill={cream} />
      {[52, 82, 112].map((y, i) => (
        <g key={y}>
          <circle cx={100} cy={y} r={9} fill={caramel} />
          <rect x={118} y={y - 5} width={[140, 112, 128][i]} height={10} rx={5} fill={latte} />
        </g>
      ))}
      <rect x={118} y={138} width={124} height={28} rx={14} fill={chestnut} />
      <path d="M169 152l7 7 14-14" fill="none" stroke={milk} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

export default function Art({ kind }: { kind: Card['art'] }) {
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 360 202">{art[kind]}</svg>
    </div>
  )
}
