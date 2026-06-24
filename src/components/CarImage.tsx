import type { BodyType } from '../data/types'

interface Props {
  body: BodyType
  colorHex: string
  /** seed for subtle per-car variation in the backdrop */
  seed?: number
  className?: string
  angle?: 'side' | 'front'
}

/* Body-type silhouette tuning: cabin proportions + roofline */
const SHAPE: Record<BodyType, { roof: number; frontSlope: number; rearSlope: number; ground: number; tall: number }> = {
  SUV:         { roof: 78,  frontSlope: 24, rearSlope: 18, ground: 150, tall: 1 },
  Sedan:       { roof: 92,  frontSlope: 40, rearSlope: 46, ground: 158, tall: 0 },
  Hatchback:   { roof: 86,  frontSlope: 34, rearSlope: 20, ground: 156, tall: 0 },
  Coupe:       { roof: 98,  frontSlope: 52, rearSlope: 54, ground: 160, tall: 0 },
  Wagon:       { roof: 86,  frontSlope: 38, rearSlope: 14, ground: 156, tall: 0 },
  Convertible: { roof: 104, frontSlope: 46, rearSlope: 40, ground: 160, tall: 0 },
  Van:         { roof: 64,  frontSlope: 20, rearSlope: 8,  ground: 152, tall: 1 },
  Pickup:      { roof: 84,  frontSlope: 26, rearSlope: 6,  ground: 150, tall: 1 },
}

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  let r = (n >> 16) + amt
  let g = ((n >> 8) & 0xff) + amt
  let b = (n & 0xff) + amt
  r = Math.max(0, Math.min(255, r))
  g = Math.max(0, Math.min(255, g))
  b = Math.max(0, Math.min(255, b))
  return `rgb(${r},${g},${b})`
}

export default function CarImage({ body, colorHex, seed = 1, className, angle = 'side' }: Props) {
  const s = SHAPE[body]
  const uid = `${body}-${seed}`.replace(/[^a-z0-9]/gi, '')
  const wheelY = s.ground - 2
  const bg1 = `hsl(${(seed * 47) % 360} 22% 16%)`
  const bg2 = `hsl(${(seed * 47 + 40) % 360} 30% 9%)`

  const light = shade(colorHex, 46)
  const dark = shade(colorHex, -40)

  // Roof line points
  const roofTop = s.roof
  const hoodFront = 70
  const trunkBack = 470

  const bodyPath = `
    M ${hoodFront - 24} 132
    C ${hoodFront - 24} 116, ${hoodFront + 8} 110, ${hoodFront + 30} 110
    L ${hoodFront + 70} 108
    C ${hoodFront + 92} 108, ${hoodFront + 96} ${roofTop + 26}, ${hoodFront + 130} ${roofTop + 18}
    L 200 ${roofTop + 2}
    C 250 ${roofTop - 6}, 320 ${roofTop - 6}, 360 ${roofTop + 4}
    C ${trunkBack - 70} ${roofTop + 14}, ${trunkBack - 40} ${roofTop + 24}, ${trunkBack - 20} ${roofTop + 30}
    L ${trunkBack} 110
    C ${trunkBack + 26} 110, ${trunkBack + 34} 118, ${trunkBack + 34} 132
    L ${trunkBack + 34} 150
    C ${trunkBack + 34} 158, ${trunkBack + 28} 160, ${trunkBack + 18} 160
    L ${hoodFront - 8} 160
    C ${hoodFront - 18} 160, ${hoodFront - 24} 154, ${hoodFront - 24} 146
    Z
  `

  const glassPath = `
    M ${hoodFront + 92} 128
    C ${hoodFront + 96} ${roofTop + 30}, ${hoodFront + 120} ${roofTop + 22}, ${hoodFront + 150} ${roofTop + 16}
    L 200 ${roofTop + 8}
    C 250 ${roofTop + 1}, 320 ${roofTop + 1}, 355 ${roofTop + 10}
    C ${trunkBack - 80} ${roofTop + 18}, ${trunkBack - 56} ${roofTop + 26}, ${trunkBack - 40} ${roofTop + 32}
    L ${trunkBack - 48} 128
    Z
  `

  const Wheel = ({ cx }: { cx: number }) => (
    <g>
      <circle cx={cx} cy={wheelY} r="30" fill="#0c0c0d" />
      <circle cx={cx} cy={wheelY} r="30" fill="none" stroke="#000" strokeWidth="1" />
      <circle cx={cx} cy={wheelY} r="17" fill="#26262a" />
      <circle cx={cx} cy={wheelY} r="17" fill={`url(#rim-${uid})`} />
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <line
            key={i}
            x1={cx}
            y1={wheelY}
            x2={cx + Math.cos(a) * 15}
            y2={wheelY + Math.sin(a) * 15}
            stroke="#3a3a40"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )
      })}
      <circle cx={cx} cy={wheelY} r="4" fill="#5a5a62" />
    </g>
  )

  return (
    <svg viewBox="0 0 540 200" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
        <linearGradient id={`paint-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.5" stopColor={colorHex} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#cfe6f2" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#5b7184" stopOpacity="0.9" />
          <stop offset="1" stopColor="#26323d" />
        </linearGradient>
        <radialGradient id={`rim-${uid}`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#d8d8de" />
          <stop offset="0.6" stopColor="#8a8a92" />
          <stop offset="1" stopColor="#3a3a40" />
        </radialGradient>
        <radialGradient id={`floor-${uid}`} cx="0.5" cy="0.1" r="0.9">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.10" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Studio backdrop */}
      <rect width="540" height="200" fill={`url(#bg-${uid})`} />
      <ellipse cx="270" cy="120" rx="320" ry="120" fill={`url(#floor-${uid})`} />
      {/* floor line */}
      <rect y="165" width="540" height="35" fill="#000" opacity="0.25" />

      {/* shadow under car */}
      <ellipse cx="270" cy={s.ground + 26} rx="220" ry="16" fill="#000" opacity="0.45" />

      {/* Car body */}
      <path d={bodyPath} fill={`url(#paint-${uid})`} stroke={dark} strokeWidth="1" />
      {/* lower accent / rocker */}
      <path
        d={`M ${hoodFront - 18} 158 L ${trunkBack + 24} 158 L ${trunkBack + 20} 164 L ${hoodFront - 12} 164 Z`}
        fill="#000"
        opacity="0.28"
      />
      {/* body highlight */}
      <path
        d={`M ${hoodFront + 10} 124 C 180 116, 360 116, ${trunkBack + 10} 124`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.22"
        strokeWidth="2"
      />

      {/* Glass */}
      <path d={glassPath} fill={`url(#glass-${uid})`} stroke="#0008" strokeWidth="1" />
      {/* pillar */}
      <line x1="270" y1={roofTop + 4} x2="270" y2="126" stroke={dark} strokeWidth="6" opacity="0.55" />

      {/* door line */}
      <path d={`M 270 130 L 270 156`} stroke="#0006" strokeWidth="1.5" />
      <circle cx="300" cy="142" r="2.5" fill="#0008" />

      {/* lights */}
      <path d={`M ${hoodFront - 22} 134 q 8 -6 18 -4 l 0 12 q -10 2 -18 -2 Z`} fill="#fff" opacity="0.85" />
      <path d={`M ${trunkBack + 30} 132 q -6 -2 -14 0 l 0 14 q 8 2 14 0 Z`} fill="#e2362b" opacity="0.9" />

      {/* Wheels + arches */}
      <path d={`M 130 ${wheelY - 4} a 34 34 0 0 1 68 0`} fill="none" stroke="#000" strokeWidth="10" opacity="0.5" />
      <path d={`M 350 ${wheelY - 4} a 34 34 0 0 1 68 0`} fill="none" stroke="#000" strokeWidth="10" opacity="0.5" />
      <Wheel cx={164} />
      <Wheel cx={384} />

      {/* reflection on floor */}
      <g opacity="0.16" transform={`translate(0 ${s.ground * 2 + 28}) scale(1 -1)`}>
        <path d={bodyPath} fill={colorHex} />
      </g>
    </svg>
  )
}
