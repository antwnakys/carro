import { useMemo, useState } from 'react'
import { MAKES, modelsForMake } from '../data/cars'
import { estimateValue } from '../lib/valuation'
import { eur } from '../lib/format'
import { Sparkles, Trend, Shield, ArrowRight, Check } from '../components/Icons'

const YEARS = Array.from({ length: 16 }, (_, i) => 2026 - i)

export default function SellPage() {
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState<number | ''>('')
  const [mileage, setMileage] = useState<number | ''>('')
  const [done, setDone] = useState(false)

  const models = make ? modelsForMake(make) : []
  const ready = make && model && year && mileage !== ''

  const result = useMemo(() => {
    if (!ready) return null
    return estimateValue({ make, model, year: Number(year), mileage: Number(mileage) })
  }, [ready, make, model, year, mileage])

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border surface px-3 py-1.5 text-xs font-medium">
          <Sparkles width={14} height={14} style={{ color: 'var(--color-brand-500)' }} /> Free · No sign-up
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">What’s your car worth?</h1>
        <p className="mx-auto mt-3 max-w-lg text-soft">Get a data-backed valuation from thousands of comparable listings — in seconds.</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border surface p-6">
          <h2 className="font-semibold">Tell us about your car</h2>
          <div className="mt-5 space-y-4">
            <Field label="Make">
              <Select value={make} onChange={(v) => { setMake(v); setModel(''); setDone(false) }} placeholder="Select make">
                {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
              </Select>
            </Field>
            <Field label="Model">
              <Select value={model} onChange={(v) => { setModel(v); setDone(false) }} placeholder={make ? 'Select model' : 'Pick a make first'} disabled={!make}>
                {models.map((m) => <option key={m} value={m}>{m}</option>)}
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Year">
                <Select value={year ? String(year) : ''} onChange={(v) => { setYear(Number(v)); setDone(false) }} placeholder="Year">
                  {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </Select>
              </Field>
              <Field label="Mileage (km)">
                <input
                  type="number"
                  value={mileage}
                  onChange={(e) => { setMileage(e.target.value ? Number(e.target.value) : ''); setDone(false) }}
                  placeholder="e.g. 65000"
                  className="w-full rounded-lg border surface-2 px-3 py-2.5 text-sm outline-none transition focus:border-[var(--color-brand-500)]"
                />
              </Field>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl border p-6" style={{ background: 'linear-gradient(150deg, color-mix(in srgb, var(--color-brand-500) 12%, var(--surface)), var(--surface))' }}>
          {!result ? (
            <div className="flex h-full min-h-56 flex-col items-center justify-center text-center text-soft">
              <Trend width={40} height={40} className="text-faint" />
              <p className="mt-3 max-w-xs text-sm">Fill in your car’s details and your estimated value will appear here instantly.</p>
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="text-sm text-soft">Estimated value</div>
              <div className="mt-1 text-5xl font-extrabold tracking-tight" style={{ color: 'var(--color-brand-500)' }}>
                {eur(result.estimate)}
              </div>
              <div className="mt-2 text-sm text-soft">
                Typical range <strong className="text-[var(--text)]">{eur(result.low)} – {eur(result.high)}</strong>
              </div>

              {/* range bar */}
              <div className="relative mt-5 h-2 rounded-full surface-2">
                <div className="absolute inset-y-0 rounded-full" style={{ left: '8%', right: '8%', background: 'color-mix(in srgb, var(--color-brand-500) 40%, transparent)' }} />
                <div className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-[var(--color-brand-500)]" style={{ left: '50%', borderColor: 'var(--surface)' }} />
              </div>

              <div className="mt-5 space-y-2 text-sm">
                {[
                  `Based on ${result.sampleSize || 'comparable'} similar ${make} listings`,
                  'Adjusted for your year and mileage',
                  'Updated against live market data',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2 text-soft">
                    <Check width={15} height={15} style={{ color: 'var(--color-brand-500)' }} /> {t}
                  </div>
                ))}
              </div>

              {done ? (
                <div className="mt-6 rounded-xl border surface p-4 text-sm animate-fade-up">
                  <div className="flex items-center gap-2 font-semibold" style={{ color: 'var(--color-brand-500)' }}>
                    <Check width={18} height={18} /> You’re all set
                  </div>
                  <p className="mt-1 text-soft">We’ve drafted your listing at {eur(result.estimate)}. Add a few photos and it goes live to thousands of buyers.</p>
                </div>
              ) : (
                <button
                  onClick={() => setDone(true)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] py-3 font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)]"
                >
                  List my car at this price <ArrowRight width={18} height={18} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* trust strip */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Sparkles, t: 'Smart pricing', d: 'Price right the first time and sell up to 2× faster.' },
          { icon: Shield, t: 'Verified buyers', d: 'Only message identity-checked, serious buyers.' },
          { icon: Trend, t: 'Zero listing fees', d: 'List for free. Keep more of your sale.' },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl border surface p-5">
            <x.icon width={22} height={22} style={{ color: 'var(--color-brand-500)' }} />
            <h3 className="mt-3 font-semibold">{x.t}</h3>
            <p className="mt-1 text-sm text-soft">{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-soft">{label}</span>
      {children}
    </label>
  )
}

function Select({ value, onChange, children, placeholder, disabled }: {
  value: string; onChange: (v: string) => void; children: React.ReactNode; placeholder: string; disabled?: boolean
}) {
  return (
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border surface-2 px-3 py-2.5 text-sm outline-none transition focus:border-[var(--color-brand-500)] disabled:opacity-50"
    >
      <option value="" disabled>{placeholder}</option>
      {children}
    </select>
  )
}
