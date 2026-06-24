import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { parseQuery } from '../lib/search'
import { eur } from '../lib/format'
import { Sparkles, Search, ArrowRight } from './Icons'

const EXAMPLES = [
  'Family SUV under €25k, automatic',
  'Electric car near Athens, low mileage',
  'Cheap hybrid hatchback after 2020',
  'BMW or Audi diesel wagon',
  'Best deals under €15k',
]

/** Turn parsed filters into human-readable chips */
function interpret(q: string): string[] {
  const p = parseQuery(q)
  const chips: string[] = []
  p.makes?.forEach((m) => chips.push(m))
  p.bodies?.forEach((b) => chips.push(b))
  p.fuels?.forEach((f) => chips.push(f))
  p.transmissions?.forEach((t) => chips.push(t))
  if (p.priceMax) chips.push(`≤ ${eur(p.priceMax)}`)
  if (p.priceMin) chips.push(`≥ ${eur(p.priceMin)}`)
  if (p.yearMin) chips.push(`${p.yearMin}+`)
  if (p.mileageMax) chips.push(`≤ ${p.mileageMax.toLocaleString()} km`)
  if (p.location) chips.push(`📍 ${p.location}`)
  if ((p as any).dealOnly) chips.push('Great deals')
  return chips
}

export default function SmartSearch({ big = false }: { big?: boolean }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const chips = useMemo(() => (q.trim().length > 2 ? interpret(q) : []), [q])

  const submit = (value?: string) => {
    const text = value ?? q
    if (!text.trim()) {
      nav('/browse')
      return
    }
    nav(`/browse?q=${encodeURIComponent(text)}`)
  }

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => { e.preventDefault(); submit() }}
        className={`group relative flex items-center gap-2 rounded-2xl border surface shadow-float transition focus-within:border-[var(--color-brand-500)] ${big ? 'p-2 pl-4' : 'p-1.5 pl-3'}`}
      >
        <Sparkles width={big ? 22 : 18} height={big ? 22 : 18} style={{ color: 'var(--color-brand-500)' }} className="shrink-0" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Describe your ideal car in plain words…"
          className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint ${big ? 'py-2.5 text-base' : 'py-2 text-sm'}`}
        />
        <button
          type="submit"
          className={`flex shrink-0 items-center gap-2 rounded-xl bg-[var(--color-brand-500)] font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)] ${big ? 'px-5 py-3' : 'px-4 py-2 text-sm'}`}
        >
          <Search width={18} height={18} />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>

      {chips.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm animate-fade-in">
          <span className="text-faint">Understood as:</span>
          {chips.map((c) => (
            <span key={c} className="rounded-full border surface-2 px-3 py-1 text-xs font-medium">{c}</span>
          ))}
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => { setQ(ex); submit(ex) }}
              className="group/chip inline-flex items-center gap-1.5 rounded-full border surface px-3 py-1.5 text-xs text-soft transition hover:border-[var(--color-brand-500)] hover:text-[var(--text)]"
            >
              {ex}
              <ArrowRight width={12} height={12} className="opacity-0 transition group-hover/chip:opacity-100" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
