import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { getCar } from '../data/cars'
import type { Car } from '../data/types'
import { eur, km } from '../lib/format'
import { dealInfo } from '../lib/deal'
import CarImage from '../components/CarImage'
import DealBadge from '../components/DealBadge'
import { X, Scale, ArrowRight, Check } from '../components/Icons'

type RowDef = {
  label: string
  get: (c: Car) => string | number
  /** which extreme is "best": lower or higher */
  best?: 'low' | 'high'
  raw?: (c: Car) => number
}

const ROWS: RowDef[] = [
  { label: 'Price', get: (c) => eur(c.price), best: 'low', raw: (c) => c.price },
  { label: 'Deal vs market', get: (c) => `${Math.round(dealInfo(c).delta)}%`, best: 'low', raw: (c) => dealInfo(c).delta },
  { label: 'Year', get: (c) => c.year, best: 'high', raw: (c) => c.year },
  { label: 'Mileage', get: (c) => km(c.mileage), best: 'low', raw: (c) => c.mileage },
  { label: 'Power', get: (c) => `${c.power} hp`, best: 'high', raw: (c) => c.power },
  { label: 'Fuel', get: (c) => c.fuel },
  { label: 'Transmission', get: (c) => c.transmission },
  { label: 'Body', get: (c) => c.body },
  { label: 'Seats', get: (c) => c.seats },
  { label: 'CO₂', get: (c) => (c.co2 === 0 ? '0 g/km' : `${c.co2} g/km`), best: 'low', raw: (c) => c.co2 },
  { label: 'Owners', get: (c) => c.owners, best: 'low', raw: (c) => c.owners },
  { label: 'Location', get: (c) => c.location },
  { label: 'Est. monthly', get: (c) => `${eur(Math.round(c.price / 60))}/mo`, best: 'low', raw: (c) => c.price },
]

export default function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useStore()
  const cars = compare.map(getCar).filter(Boolean) as Car[]

  if (cars.length === 0) {
    return (
      <div className="mx-auto grid max-w-lg place-items-center px-4 py-28 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl surface-2"><Scale width={30} height={30} className="text-faint" /></div>
        <h1 className="mt-5 text-2xl font-bold">Nothing to compare yet</h1>
        <p className="mt-2 text-soft">Add up to 4 cars using the compare button on any listing, then see them side by side.</p>
        <Link to="/browse" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-3 font-semibold text-[#04130d]">
          Browse cars <ArrowRight width={18} height={18} />
        </Link>
      </div>
    )
  }

  const bestIndex = (row: RowDef): number => {
    if (!row.best || !row.raw) return -1
    const vals = cars.map((c) => row.raw!(c))
    const target = row.best === 'low' ? Math.min(...vals) : Math.max(...vals)
    // only highlight if there is a unique winner
    if (vals.filter((v) => v === target).length > 1) return -1
    return vals.indexOf(target)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">Compare {cars.length} cars</h1>
        <button onClick={clearCompare} className="text-sm text-soft hover:text-[var(--text)]">Clear all</button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          {/* Header row */}
          <div className="grid" style={{ gridTemplateColumns: `160px repeat(${cars.length}, minmax(200px, 1fr))` }}>
            <div />
            {cars.map((c) => (
              <div key={c.id} className="px-3">
                <div className="relative overflow-hidden rounded-xl border surface">
                  <CarImage body={c.body} colorHex={c.colorHex} seed={parseInt(c.id.slice(1), 10)} className="aspect-[16/10] w-full" />
                  <button
                    onClick={() => toggleCompare(c.id)}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg glass"
                    aria-label="Remove"
                  ><X width={15} height={15} /></button>
                </div>
                <Link to={`/car/${c.id}`} className="mt-2 block px-1">
                  <div className="font-semibold leading-tight hover:text-[var(--color-brand-500)]">{c.make} {c.model}</div>
                  <div className="text-sm text-soft">{c.variant}</div>
                  <div className="mt-1"><DealBadge car={c} /></div>
                </Link>
              </div>
            ))}
          </div>

          {/* Spec rows */}
          <div className="mt-4 rounded-2xl border surface">
            {ROWS.map((row, ri) => {
              const winner = bestIndex(row)
              return (
                <div
                  key={row.label}
                  className="grid items-center"
                  style={{ gridTemplateColumns: `160px repeat(${cars.length}, minmax(200px, 1fr))`, borderTop: ri ? '1px solid var(--border)' : 'none' }}
                >
                  <div className="px-4 py-3 text-sm font-medium text-soft">{row.label}</div>
                  {cars.map((c, ci) => (
                    <div key={c.id} className="px-4 py-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm"
                        style={winner === ci ? { background: 'color-mix(in srgb, var(--color-brand-500) 16%, transparent)', color: 'var(--color-brand-500)', fontWeight: 600 } : undefined}
                      >
                        {winner === ci && <Check width={13} height={13} />}
                        {row.get(c)}
                      </span>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
