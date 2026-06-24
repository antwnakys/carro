import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CARS } from '../data/cars'
import type { BodyType, Fuel } from '../data/types'
import { applyFilters, countActive, emptyFilters, parseQuery, sortCars, type Filters, type SortKey } from '../lib/search'
import CarCard from '../components/CarCard'
import FilterPanel from '../components/FilterPanel'
import SmartSearch from '../components/SmartSearch'
import { Sliders, X, Search } from '../components/Icons'

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'relevance', label: 'Best match' },
  { key: 'deal', label: 'Best deal' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'year-desc', label: 'Newest' },
  { key: 'mileage-asc', label: 'Lowest mileage' },
]

function fromParams(p: URLSearchParams): Filters {
  const base = emptyFilters()
  const q = p.get('q')
  if (q) {
    const parsed = parseQuery(q)
    Object.assign(base, parsed)
  }
  if (p.get('make')) base.makes = [p.get('make')!]
  if (p.get('body')) base.bodies = [p.get('body') as BodyType]
  if (p.get('fuel')) base.fuels = [p.get('fuel') as Fuel]
  if (p.get('deal')) base.dealOnly = true
  return base
}

export default function BrowsePage() {
  const [params, setParams] = useSearchParams()
  const [filters, setFilters] = useState<Filters>(() => fromParams(params))
  const [sort, setSort] = useState<SortKey>('relevance')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [visible, setVisible] = useState(12)

  // Re-sync when navigating with new params (e.g. from home links / header search)
  useEffect(() => {
    setFilters(fromParams(params))
    setVisible(12)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.toString()])

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }))
  const reset = () => {
    setFilters(emptyFilters())
    setParams({})
  }

  const results = useMemo(() => {
    const filtered = applyFilters(CARS, filters)
    return sortCars(filtered, sort, filters.q)
  }, [filters, sort])

  const active = countActive(filters)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5">
        <SmartSearch />
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
            <FilterPanel f={filters} set={set} reset={reset} />
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold sm:text-xl">
                {results.length} {results.length === 1 ? 'car' : 'cars'}
                {filters.q && <span className="text-soft"> for “{filters.q}”</span>}
              </h1>
              {active > 0 && <p className="text-sm text-soft">{active} filter{active === 1 ? '' : 's'} applied</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex items-center gap-2 rounded-lg border surface px-3 py-2 text-sm font-medium lg:hidden"
              >
                <Sliders width={16} height={16} /> Filters
                {active > 0 && <span className="rounded-full bg-[var(--color-brand-500)] px-1.5 text-xs font-bold text-[#04130d]">{active}</span>}
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-lg border surface px-3 py-2 text-sm outline-none transition focus:border-[var(--color-brand-500)]"
              >
                {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border surface py-24 text-center">
              <Search width={36} height={36} className="text-faint" />
              <h2 className="mt-4 text-lg font-semibold">No cars match your search</h2>
              <p className="mt-1 max-w-sm text-sm text-soft">Try widening your price range or removing a filter or two.</p>
              <button onClick={reset} className="mt-5 rounded-lg bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-[#04130d]">Clear filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, visible).map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
              </div>
              {visible < results.length && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setVisible((v) => v + 12)}
                    className="rounded-xl border surface px-6 py-3 text-sm font-semibold transition hover:border-[var(--color-brand-500)]"
                  >
                    Show more ({results.length - visible} left)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto surface p-5 shadow-float">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-bold">Filters</span>
              <button onClick={() => setMobileOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-lg surface-2"><X width={18} height={18} /></button>
            </div>
            <FilterPanel f={filters} set={set} reset={reset} />
            <button onClick={() => setMobileOpen(false)} className="mt-4 w-full rounded-xl bg-[var(--color-brand-500)] py-3 font-semibold text-[#04130d]">
              Show {results.length} cars
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
