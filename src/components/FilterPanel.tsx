import type { Filters } from '../lib/search'
import type { BodyType, Fuel, Transmission } from '../data/types'
import { MAKES, ALL_BODY_TYPES, ALL_FUELS, ALL_TRANSMISSIONS, modelsForMake } from '../data/cars'

interface Props {
  f: Filters
  set: (patch: Partial<Filters>) => void
  reset: () => void
}

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b py-5">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {children}
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg border px-3 py-1.5 text-sm transition"
      style={
        active
          ? { background: 'var(--color-brand-500)', color: '#04130d', borderColor: 'var(--color-brand-500)', fontWeight: 600 }
          : { background: 'var(--surface-2)' }
      }
    >
      {children}
    </button>
  )
}

function NumberInput({ value, placeholder, onChange }: { value?: number; placeholder: string; onChange: (v?: number) => void }) {
  return (
    <input
      type="number"
      value={value ?? ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
      className="w-full rounded-lg border surface-2 px-3 py-2 text-sm outline-none transition focus:border-[var(--color-brand-500)]"
    />
  )
}

export default function FilterPanel({ f, set, reset }: Props) {
  const availableModels = f.makes.flatMap((m) => modelsForMake(m))

  return (
    <div>
      <div className="flex items-center justify-between pb-3">
        <h2 className="font-bold">Filters</h2>
        <button onClick={reset} className="text-sm text-soft transition hover:text-[var(--text)]">Reset all</button>
      </div>

      <Section title="Deal rating">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={f.dealOnly}
            onChange={(e) => set({ dealOnly: e.target.checked })}
            className="peer sr-only"
          />
          <span className="relative h-6 w-11 rounded-full transition" style={{ background: f.dealOnly ? 'var(--color-brand-500)' : 'var(--surface-2)' }}>
            <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all" style={{ left: f.dealOnly ? '22px' : '2px' }} />
          </span>
          <span className="text-sm">Good deals only</span>
        </label>
      </Section>

      <Section title="Price (€)">
        <div className="flex items-center gap-2">
          <NumberInput value={f.priceMin} placeholder="Min" onChange={(v) => set({ priceMin: v })} />
          <span className="text-faint">–</span>
          <NumberInput value={f.priceMax} placeholder="Max" onChange={(v) => set({ priceMax: v })} />
        </div>
      </Section>

      <Section title="Make">
        <div className="flex flex-wrap gap-2">
          {MAKES.map((m) => (
            <Chip key={m} active={f.makes.includes(m)} onClick={() => set({ makes: toggle(f.makes, m), models: [] })}>
              {m}
            </Chip>
          ))}
        </div>
      </Section>

      {availableModels.length > 0 && (
        <Section title="Model">
          <div className="flex flex-wrap gap-2">
            {availableModels.map((m) => (
              <Chip key={m} active={f.models.includes(m)} onClick={() => set({ models: toggle(f.models, m) })}>
                {m}
              </Chip>
            ))}
          </div>
        </Section>
      )}

      <Section title="Body type">
        <div className="flex flex-wrap gap-2">
          {ALL_BODY_TYPES.map((b: BodyType) => (
            <Chip key={b} active={f.bodies.includes(b)} onClick={() => set({ bodies: toggle(f.bodies, b) })}>
              {b}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Fuel">
        <div className="flex flex-wrap gap-2">
          {ALL_FUELS.map((fl: Fuel) => (
            <Chip key={fl} active={f.fuels.includes(fl)} onClick={() => set({ fuels: toggle(f.fuels, fl) })}>
              {fl}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Transmission">
        <div className="flex flex-wrap gap-2">
          {ALL_TRANSMISSIONS.map((t: Transmission) => (
            <Chip key={t} active={f.transmissions.includes(t)} onClick={() => set({ transmissions: toggle(f.transmissions, t) })}>
              {t}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Year & mileage">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <NumberInput value={f.yearMin} placeholder="From year" onChange={(v) => set({ yearMin: v })} />
            <NumberInput value={f.yearMax} placeholder="To year" onChange={(v) => set({ yearMax: v })} />
          </div>
          <NumberInput value={f.mileageMax} placeholder="Max mileage (km)" onChange={(v) => set({ mileageMax: v })} />
        </div>
      </Section>
    </div>
  )
}
