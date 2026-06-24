import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { getCar } from '../data/cars'
import CarImage from './CarImage'
import { X, Scale, ArrowRight } from './Icons'

export default function CompareTray() {
  const { compare, toggleCompare, clearCompare } = useStore()
  if (compare.length === 0) return null
  const cars = compare.map(getCar).filter(Boolean)

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-4">
      <div className="pointer-events-auto flex w-full max-w-3xl items-center gap-3 rounded-2xl border surface px-3 py-2.5 shadow-float animate-fade-up">
        <Scale width={20} height={20} style={{ color: 'var(--color-brand-500)' }} className="ml-1 shrink-0" />
        <div className="flex flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
          {cars.map((c) => (
            <div key={c!.id} className="relative shrink-0">
              <div className="h-11 w-16 overflow-hidden rounded-lg border">
                <CarImage body={c!.body} colorHex={c!.colorHex} seed={parseInt(c!.id.slice(1), 10)} className="h-full w-full" />
              </div>
              <button
                onClick={() => toggleCompare(c!.id)}
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full surface-2 border"
                aria-label="Remove"
              >
                <X width={11} height={11} />
              </button>
            </div>
          ))}
          {Array.from({ length: Math.max(0, 2 - cars.length) }).map((_, i) => (
            <div key={i} className="grid h-11 w-16 shrink-0 place-items-center rounded-lg border border-dashed text-[10px] text-faint">
              Add
            </div>
          ))}
        </div>
        <button onClick={clearCompare} className="hidden shrink-0 px-2 text-sm text-faint hover:text-[var(--text)] sm:block">Clear</button>
        <Link
          to="/compare"
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)]"
        >
          Compare {cars.length} <ArrowRight width={16} height={16} />
        </Link>
      </div>
    </div>
  )
}
