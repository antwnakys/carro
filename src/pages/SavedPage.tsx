import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { getCar } from '../data/cars'
import type { Car } from '../data/types'
import CarCard from '../components/CarCard'
import { Heart, ArrowRight } from '../components/Icons'
import { eur } from '../lib/format'

export default function SavedPage() {
  const { saved } = useStore()
  const cars = saved.map(getCar).filter(Boolean) as Car[]

  if (cars.length === 0) {
    return (
      <div className="mx-auto grid max-w-lg place-items-center px-4 py-28 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl surface-2"><Heart width={30} height={30} className="text-faint" /></div>
        <h1 className="mt-5 text-2xl font-bold">No saved cars yet</h1>
        <p className="mt-2 text-soft">Tap the heart on any car to keep it here for later.</p>
        <Link to="/browse" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-3 font-semibold text-[#04130d]">
          Start browsing <ArrowRight width={18} height={18} />
        </Link>
      </div>
    )
  }

  const total = cars.reduce((s, c) => s + c.price, 0)
  const avg = Math.round(total / cars.length)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Saved cars</h1>
          <p className="text-soft">{cars.length} car{cars.length === 1 ? '' : 's'} · avg {eur(avg)}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cars.map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
      </div>
    </div>
  )
}
