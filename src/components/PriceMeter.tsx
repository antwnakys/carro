import type { Car } from '../data/types'
import { dealInfo, DEAL_COLOR } from '../lib/deal'
import { eur } from '../lib/format'

/** Visualises asking price vs estimated market value */
export default function PriceMeter({ car }: { car: Car }) {
  const d = dealInfo(car)
  const color = DEAL_COLOR[d.rating]
  // Map delta (-20%..+20%) to 0..100 on the bar
  const pos = Math.max(4, Math.min(96, 50 + d.delta * 2.2))
  const marketPos = 50

  return (
    <div className="rounded-2xl border surface p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-soft">Carro price check</div>
          <div className="mt-0.5 text-lg font-bold" style={{ color }}>{d.label}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-soft">Est. market value</div>
          <div className="font-semibold">{eur(car.marketValue)}</div>
        </div>
      </div>

      <div className="relative mt-5 h-2.5 rounded-full" style={{ background: 'linear-gradient(90deg, #10b981, #22c55e, #f59e0b, #ef4444)' }}>
        {/* market marker */}
        <div className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2" style={{ left: `${marketPos}%`, background: 'var(--text)' }} />
        {/* price pointer */}
        <div
          className="absolute -top-1 h-4.5 w-4.5 -translate-x-1/2 rounded-full border-2 shadow-float"
          style={{ left: `${pos}%`, height: 18, width: 18, background: color, borderColor: 'var(--bg)' }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-faint">
        <span>Below market</span>
        <span>Market value</span>
        <span>Above market</span>
      </div>

      <p className="mt-4 text-sm text-soft">
        This {car.make} is priced{' '}
        <strong style={{ color }}>
          {Math.abs(Math.round(d.delta))}% {d.delta < 0 ? 'below' : 'above'}
        </strong>{' '}
        our estimate, based on {car.year} {car.model} listings with similar mileage and spec.
      </p>
    </div>
  )
}
