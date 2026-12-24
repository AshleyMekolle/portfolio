// Still, solid-looking blocks behind the page. Three flat browns give the depth, so no gradients.

const top = '#EFDFCD'
const left = '#E5CDB3'
const right = '#C99A6B'

// One isometric box with its front corner column at (x, y).
function Box({ x, y, s, h = s }: { x: number; y: number; s: number; h?: number }) {
  const w = s * 0.866
  return (
    <>
      <path d={`M${x} ${y}l${w} ${s / 2}-${w} ${s / 2}-${w}-${s / 2}z`} fill={top} />
      <path d={`M${x - w} ${y + s / 2}l${w} ${s / 2}v${h}l-${w}-${s / 2}z`} fill={left} />
      <path d={`M${x + w} ${y + s / 2}l-${w} ${s / 2}v${h}l${w}-${s / 2}z`} fill={right} />
    </>
  )
}

const shapes = [
  // a stack of three
  <g key="stack">
    <Box x={38} y={52} s={40} />
    <Box x={72.6} y={72} s={40} />
    <Box x={55.3} y={22} s={40} />
  </g>,
  // a single cube
  <Box key="cube" x={60} y={14} s={56} />,
  // a flat slab
  <Box key="slab" x={60} y={30} s={58} h={16} />,
  // a tall column
  <Box key="column" x={60} y={6} s={32} h={72} />,
]

const places = [
  { shape: 0, at: 'b1' },
  { shape: 1, at: 'b2' },
  { shape: 3, at: 'b3' },
  { shape: 2, at: 'b4' },
  { shape: 1, at: 'b5' },
  { shape: 0, at: 'b6' },
]

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {places.map((p) => (
        <svg key={p.at} className={p.at} viewBox="0 0 120 130">
          {shapes[p.shape]}
        </svg>
      ))}
    </div>
  )
}
