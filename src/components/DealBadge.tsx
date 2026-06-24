import type { Car } from '../data/types'
import { dealInfo, DEAL_COLOR } from '../lib/deal'

export default function DealBadge({ car, size = 'sm' }: { car: Car; size?: 'sm' | 'md' }) {
  const d = dealInfo(car)
  const color = DEAL_COLOR[d.rating]
  const pad = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${pad}`}
      style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {d.label}
      {d.rating === 'great' && (
        <span className="opacity-80">{Math.round(d.delta)}%</span>
      )}
    </span>
  )
}
