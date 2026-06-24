import { Link } from 'react-router-dom'
import type { Car } from '../data/types'
import { eur, km, timeAgo } from '../lib/format'
import { useStore } from '../store'
import CarImage from './CarImage'
import DealBadge from './DealBadge'
import { Heart, HeartFill, Scale, Pin, Calendar, Gauge, Fuel as FuelI, Shield, Check } from './Icons'

export default function CarCard({ car, index = 0 }: { car: Car; index?: number }) {
  const { isSaved, toggleSave, inCompare, toggleCompare } = useStore()
  const saved = isSaved(car.id)
  const comparing = inCompare(car.id)
  const seed = parseInt(car.id.slice(1), 10)

  return (
    <Link
      to={`/car/${car.id}`}
      className="card-hover group block overflow-hidden rounded-2xl border surface animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CarImage body={car.body} colorHex={car.colorHex} seed={seed} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-md glass px-2 py-1 text-[11px] font-medium text-soft">{timeAgo(car.listedDaysAgo)}</span>
          {car.seller.verified && (
            <span className="flex items-center gap-1 rounded-md glass px-2 py-1 text-[11px] font-medium" style={{ color: 'var(--color-brand-400)' }}>
              <Shield width={12} height={12} /> Verified
            </span>
          )}
        </div>
        <div className="absolute right-3 top-3 flex gap-1.5">
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(car.id) }}
            aria-label="Compare"
            className="flex h-8 w-8 items-center justify-center rounded-lg glass transition hover:scale-110"
            style={{ color: comparing ? 'var(--color-brand-400)' : 'var(--text)' }}
          >
            {comparing ? <Check width={16} height={16} /> : <Scale width={16} height={16} />}
          </button>
          <button
            onClick={(e) => { e.preventDefault(); toggleSave(car.id) }}
            aria-label="Save"
            className="flex h-8 w-8 items-center justify-center rounded-lg glass transition hover:scale-110"
            style={{ color: saved ? '#fb7185' : 'var(--text)' }}
          >
            {saved ? <HeartFill width={16} height={16} /> : <Heart width={16} height={16} />}
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <DealBadge car={car} />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-semibold leading-tight">
              {car.make} {car.model}
            </h3>
            <p className="truncate text-sm text-soft">{car.variant}</p>
          </div>
          <div className="text-right">
            <div className="font-bold">{eur(car.price)}</div>
            <div className="text-[11px] text-faint">
              ~{eur(Math.round(car.price / 60))}/mo
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[13px] text-soft">
          <span className="inline-flex items-center gap-1"><Calendar width={14} height={14} className="text-faint" />{car.year}</span>
          <span className="inline-flex items-center gap-1"><Gauge width={14} height={14} className="text-faint" />{km(car.mileage)}</span>
          <span className="inline-flex items-center gap-1"><FuelI width={14} height={14} className="text-faint" />{car.fuel}</span>
          <span className="inline-flex items-center gap-1"><Pin width={14} height={14} className="text-faint" />{car.location}</span>
        </div>
      </div>
    </Link>
  )
}
