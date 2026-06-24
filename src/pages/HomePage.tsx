import { Link } from 'react-router-dom'
import { CARS, MAKES, MAKE_HEX, ALL_BODY_TYPES } from '../data/cars'
import { dealInfo } from '../lib/deal'
import { compact } from '../lib/format'
import CarCard from '../components/CarCard'
import SmartSearch from '../components/SmartSearch'
import { Sparkles, Shield, Trend, Bolt, ArrowRight, Star } from '../components/Icons'

const STATS = [
  { value: `${compact(CARS.length * 1240)}+`, label: 'Cars listed' },
  { value: '4.9', label: 'Buyer rating' },
  { value: '12 min', label: 'Avg. to first reply' },
  { value: '€0', label: 'Buyer fees' },
]

const FEATURES = [
  { icon: Sparkles, title: 'AI price intelligence', body: 'Every listing is scored against live market data so you instantly know a great deal from an overpriced one.' },
  { icon: Shield, title: 'Verified sellers', body: 'Identity-checked dealers and private sellers, with transparent ratings and history on every profile.' },
  { icon: Trend, title: 'Instant valuation', body: 'Get a data-backed estimate of any car’s worth in seconds — whether you’re buying or selling.' },
  { icon: Bolt, title: 'Built for EVs', body: 'Battery health, range and charging info surfaced front-and-center for every electric vehicle.' },
]

export default function HomePage() {
  const deals = [...CARS]
    .sort((a, b) => dealInfo(a).delta - dealInfo(b).delta)
    .slice(0, 8)

  const electric = CARS.filter((c) => c.fuel === 'Electric').slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(60% 60% at 50% 0%, color-mix(in srgb, var(--color-brand-500) 22%, transparent), transparent 70%)',
          }}
        />
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-16 text-center sm:pt-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border surface px-3 py-1.5 text-xs font-medium text-soft animate-fade-up">
            <span className="flex h-2 w-2"><span className="absolute h-2 w-2 animate-ping rounded-full bg-[var(--color-brand-500)] opacity-75" /><span className="h-2 w-2 rounded-full bg-[var(--color-brand-500)]" /></span>
            Now with AI-powered natural language search
          </div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl animate-fade-up" style={{ animationDelay: '60ms' }}>
            Find your next car,
            <br />
            <span style={{ color: 'var(--color-brand-500)' }}>the smart way.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-soft sm:text-lg animate-fade-up" style={{ animationDelay: '120ms' }}>
            Skip the endless filters. Just tell us what you want — Carro understands
            plain language and finds the best-value cars in Greece.
          </p>

          <div className="mx-auto mt-8 max-w-2xl animate-fade-up" style={{ animationDelay: '180ms' }}>
            <SmartSearch big />
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto max-w-4xl px-4 pb-4">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="surface px-4 py-5 text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--color-brand-500)' }}>{s.value}</div>
                <div className="mt-1 text-xs text-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by body type */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHead title="Browse by type" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {ALL_BODY_TYPES.map((b) => {
            const count = CARS.filter((c) => c.body === b).length
            return (
              <Link
                key={b}
                to={`/browse?body=${b}`}
                className="card-hover flex flex-col items-center gap-2 rounded-xl border surface px-3 py-5 text-center"
              >
                <span className="text-2xl">{BODY_EMOJI[b]}</span>
                <span className="text-sm font-medium">{b}</span>
                <span className="text-[11px] text-faint">{count} cars</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Great deals */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <SectionHead
          title="Today’s best deals"
          sub="Priced furthest below our market estimate"
          to="/browse?deal=1"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((c, i) => (
            <CarCard key={c.id} car={c} index={i} />
          ))}
        </div>
      </section>

      {/* Why Carro */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">Why people switch to Carro</h2>
          <p className="mx-auto mt-3 max-w-xl text-soft">Everything the old classifieds never gave you — transparency, intelligence, and a little delight.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'color-mix(in srgb, var(--color-brand-500) 16%, transparent)', color: 'var(--color-brand-500)' }}>
                <f.icon width={22} height={22} />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Electric */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <SectionHead title="Go electric" sub="The most popular EVs right now" to="/browse?fuel=Electric" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {electric.map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
        </div>
      </section>

      {/* Browse by make */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHead title="Shop by brand" />
        <div className="flex flex-wrap gap-3">
          {MAKES.map((m) => (
            <Link
              key={m}
              to={`/browse?make=${encodeURIComponent(m)}`}
              className="card-hover flex items-center gap-2.5 rounded-xl border surface px-4 py-3 font-medium"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: MAKE_HEX[m] }} />
              {m}
            </Link>
          ))}
        </div>
      </section>

      {/* Sell CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border p-8 sm:p-14" style={{ background: 'linear-gradient(120deg, color-mix(in srgb, var(--color-brand-500) 14%, var(--surface)), var(--surface))' }}>
          <div className="relative z-10 max-w-lg">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border surface px-3 py-1 text-xs font-medium"><Star width={12} height={12} style={{ color: 'var(--color-brand-500)' }} /> Free instant valuation</div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Selling? Know your car’s worth in 30 seconds.</h2>
            <p className="mt-3 text-soft">Our pricing engine analyses thousands of comparable listings to give you a fair, data-backed value — then helps you list it in minutes.</p>
            <Link to="/sell" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-3 font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)]">
              Value my car <ArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const BODY_EMOJI: Record<string, string> = {
  SUV: '🚙', Sedan: '🚗', Hatchback: '🚘', Coupe: '🏎️',
  Wagon: '🚐', Convertible: '🚖', Van: '🚛', Pickup: '🛻',
}

function SectionHead({ title, sub, to }: { title: string; sub?: string; to?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        {sub && <p className="mt-1 text-sm text-soft">{sub}</p>}
      </div>
      {to && (
        <Link to={to} className="flex shrink-0 items-center gap-1 text-sm font-medium text-soft transition hover:text-[var(--text)]">
          View all <ArrowRight width={15} height={15} />
        </Link>
      )}
    </div>
  )
}
