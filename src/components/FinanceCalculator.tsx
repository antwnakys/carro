import { useState } from 'react'
import { eur, monthlyPayment } from '../lib/format'

export default function FinanceCalculator({ price }: { price: number }) {
  const [deposit, setDeposit] = useState(Math.round((price * 0.2) / 100) * 100)
  const [term, setTerm] = useState(60)
  const [rate, setRate] = useState(6.9)

  const principal = Math.max(0, price - deposit)
  const monthly = monthlyPayment(principal, rate, term)
  const total = monthly * term + deposit
  const interest = total - price

  return (
    <div className="rounded-2xl border surface p-5">
      <h3 className="font-semibold">Finance this car</h3>
      <p className="mt-0.5 text-sm text-soft">Representative example — adjust to fit your budget.</p>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold" style={{ color: 'var(--color-brand-500)' }}>{eur(Math.round(monthly))}</span>
        <span className="text-soft">/ month</span>
      </div>

      <div className="mt-5 space-y-5">
        <Slider label="Deposit" value={eur(deposit)} min={0} max={Math.round(price * 0.6)} step={500} val={deposit} onChange={setDeposit} />
        <Slider label="Term" value={`${term} months`} min={12} max={84} step={12} val={term} onChange={setTerm} />
        <Slider label="APR" value={`${rate.toFixed(1)}%`} min={2.9} max={12.9} step={0.5} val={rate} onChange={setRate} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border text-center">
        {[
          { l: 'Amount financed', v: eur(principal) },
          { l: 'Total interest', v: eur(Math.round(interest)) },
          { l: 'Total payable', v: eur(Math.round(total)) },
        ].map((x) => (
          <div key={x.l} className="surface-2 px-2 py-3">
            <div className="text-[11px] text-faint">{x.l}</div>
            <div className="mt-0.5 text-sm font-semibold">{x.v}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-faint">Illustrative only. Subject to status and approval.</p>
    </div>
  )
}

function Slider({ label, value, min, max, step, val, onChange }: {
  label: string; value: string; min: number; max: number; step: number; val: number; onChange: (n: number) => void
}) {
  const pct = ((val - min) / (max - min)) * 100
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="text-soft">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none"
        style={{ background: `linear-gradient(90deg, var(--color-brand-500) ${pct}%, var(--surface-2) ${pct}%)` }}
      />
    </div>
  )
}
