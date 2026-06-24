import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CARS, getCar } from '../data/cars'
import { eur, km, timeAgo, compact } from '../lib/format'
import { useStore } from '../store'
import CarImage from '../components/CarImage'
import DealBadge from '../components/DealBadge'
import PriceMeter from '../components/PriceMeter'
import FinanceCalculator from '../components/FinanceCalculator'
import CarCard from '../components/CarCard'
import {
  Heart, HeartFill, Scale, Check, Calendar, Gauge, Fuel as FuelI, Cog, Bolt,
  Pin, Users, Door, Shield, Star, Phone, Eye, ChevronLeft, ChevronRight, Sparkles,
} from '../components/Icons'

export default function ListingPage() {
  const { id } = useParams()
  const car = id ? getCar(id) : undefined
  const { isSaved, toggleSave, inCompare, toggleCompare } = useStore()
  const [shot, setShot] = useState(0)

  if (!car) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Car not found</h1>
        <Link to="/browse" className="mt-4 inline-block text-[var(--color-brand-500)]">Back to browse</Link>
      </div>
    )
  }

  const seed = parseInt(car.id.slice(1), 10)
  const shots = [seed, seed + 100, seed + 200, seed + 300, seed + 400]
  const saved = isSaved(car.id)
  const comparing = inCompare(car.id)

  const specs = [
    { icon: Calendar, label: 'Year', value: car.year },
    { icon: Gauge, label: 'Mileage', value: km(car.mileage) },
    { icon: FuelI, label: 'Fuel', value: car.fuel },
    { icon: Cog, label: 'Gearbox', value: car.transmission },
    { icon: Bolt, label: 'Power', value: `${car.power} hp` },
    { icon: car.fuel === 'Electric' ? Bolt : FuelI, label: 'Engine', value: car.engineCc ? `${(car.engineCc / 1000).toFixed(1)}L` : 'Electric' },
    { icon: Users, label: 'Seats', value: car.seats },
    { icon: Door, label: 'Doors', value: car.doors },
    { icon: Pin, label: 'Location', value: car.location },
    { icon: Check, label: 'Owners', value: car.owners },
  ]

  const similar = CARS.filter((c) => c.id !== car.id && c.body === car.body)
    .sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price))
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-soft">
        <Link to="/browse" className="hover:text-[var(--text)]">Browse</Link>
        <span className="text-faint">/</span>
        <Link to={`/browse?make=${encodeURIComponent(car.make)}`} className="hover:text-[var(--text)]">{car.make}</Link>
        <span className="text-faint">/</span>
        <span className="text-[var(--text)]">{car.model}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        {/* Left column */}
        <div>
          {/* Gallery */}
          <div className="overflow-hidden rounded-2xl border surface">
            <div className="relative aspect-[16/10]">
              <CarImage body={car.body} colorHex={car.colorHex} seed={shots[shot]} className="h-full w-full" />
              <div className="absolute left-4 top-4"><DealBadge car={car} size="md" /></div>
              <button
                onClick={() => setShot((s) => (s - 1 + shots.length) % shots.length)}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full glass"
                aria-label="Previous"
              ><ChevronLeft width={20} height={20} /></button>
              <button
                onClick={() => setShot((s) => (s + 1) % shots.length)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full glass"
                aria-label="Next"
              ><ChevronRight width={20} height={20} /></button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {shots.map((_, i) => (
                  <span key={i} className="h-1.5 rounded-full transition-all" style={{ width: i === shot ? 18 : 6, background: i === shot ? 'var(--color-brand-500)' : 'rgba(255,255,255,0.5)' }} />
                ))}
              </div>
            </div>
            <div className="flex gap-2 p-2">
              {shots.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setShot(i)}
                  className="aspect-[16/10] flex-1 overflow-hidden rounded-lg border-2 transition"
                  style={{ borderColor: i === shot ? 'var(--color-brand-500)' : 'transparent' }}
                >
                  <CarImage body={car.body} colorHex={car.colorHex} seed={s} className="h-full w-full" />
                </button>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div className="mt-6 rounded-2xl border surface p-5">
            <h2 className="font-semibold">Key specifications</h2>
            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border sm:grid-cols-3 lg:grid-cols-5">
              {specs.map((s) => (
                <div key={s.label} className="surface-2 px-3 py-4">
                  <s.icon width={18} height={18} className="text-faint" />
                  <div className="mt-2 text-[11px] text-faint">{s.label}</div>
                  <div className="text-sm font-semibold">{s.value}</div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {car.accidentFree && <Badge ok>Accident-free history</Badge>}
              {car.serviceHistory && <Badge ok>Full service history</Badge>}
              <Badge ok>{car.co2 === 0 ? 'Zero emissions' : `${car.co2} g/km CO₂`}</Badge>
              <Badge>{car.color}</Badge>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 rounded-2xl border surface p-5">
            <h2 className="font-semibold">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">{car.description}</p>
          </div>

          {/* Features */}
          <div className="mt-6 rounded-2xl border surface p-5">
            <h2 className="font-semibold">Equipment & features</h2>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {car.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: 'color-mix(in srgb, var(--color-brand-500) 18%, transparent)', color: 'var(--color-brand-500)' }}>
                    <Check width={13} height={13} />
                  </span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column (sticky) */}
        <div className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border surface p-5">
            <div className="flex items-center gap-2 text-sm text-soft">
              <span>{timeAgo(car.listedDaysAgo)}</span>
              <span className="text-faint">·</span>
              <span className="inline-flex items-center gap-1"><Eye width={14} height={14} /> {compact(car.views)} views</span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight">{car.make} {car.model}</h1>
            <p className="text-soft">{car.variant}</p>
            <div className="mt-4 flex items-end justify-between">
              <div className="text-3xl font-extrabold">{eur(car.price)}</div>
              <DealBadge car={car} size="md" />
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => toggleSave(car.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition hover:border-[var(--color-brand-500)]"
                style={{ color: saved ? '#fb7185' : 'var(--text)' }}
              >
                {saved ? <HeartFill width={18} height={18} /> : <Heart width={18} height={18} />}
                {saved ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={() => toggleCompare(car.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition hover:border-[var(--color-brand-500)]"
                style={{ color: comparing ? 'var(--color-brand-500)' : 'var(--text)' }}
              >
                {comparing ? <Check width={18} height={18} /> : <Scale width={18} height={18} />}
                {comparing ? 'Comparing' : 'Compare'}
              </button>
            </div>
          </div>

          <PriceMeter car={car} />

          {/* Seller */}
          <div className="rounded-2xl border surface p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold" style={{ background: 'var(--surface-2)' }}>
                {car.seller.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-semibold">{car.seller.name}</span>
                  {car.seller.verified && <Shield width={15} height={15} style={{ color: 'var(--color-brand-500)' }} />}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-soft">
                  <span className="inline-flex items-center gap-0.5"><Star width={13} height={13} style={{ color: '#f59e0b' }} /> {car.seller.rating}</span>
                  <span className="text-faint">·</span>
                  <span>{car.seller.reviews} reviews</span>
                  <span className="text-faint">·</span>
                  <span>{car.seller.type}</span>
                </div>
              </div>
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] py-3 font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)]">
              <Phone width={18} height={18} /> Show number
            </button>
            <button className="mt-2 w-full rounded-xl border py-3 text-sm font-semibold transition hover:border-[var(--color-brand-500)]">
              Message seller
            </button>
            <div className="mt-3 flex items-center gap-2 rounded-lg surface-2 px-3 py-2.5 text-xs text-soft">
              <Shield width={16} height={16} style={{ color: 'var(--color-brand-500)' }} className="shrink-0" />
              Protected by Carro Buyer Guarantee — inspect before you pay.
            </div>
          </div>

          <FinanceCalculator price={car.price} />
        </div>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 flex items-center gap-2 text-xl font-bold">
            <Sparkles width={20} height={20} style={{ color: 'var(--color-brand-500)' }} /> Similar cars you might like
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
          </div>
        </section>
      )}
    </div>
  )
}

function Badge({ children, ok }: { children: React.ReactNode; ok?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
      style={ok
        ? { background: 'color-mix(in srgb, var(--color-brand-500) 14%, transparent)', color: 'var(--color-brand-500)' }
        : { background: 'var(--surface-2)', color: 'var(--text-soft)' }}
    >
      {ok && <Check width={12} height={12} />} {children}
    </span>
  )
}
