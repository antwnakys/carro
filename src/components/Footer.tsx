import { Link } from 'react-router-dom'
import { Logo } from './Icons'

const groups = [
  { title: 'Buy', links: ['Browse cars', 'Electric & hybrid', 'Great deals', 'New arrivals'] },
  { title: 'Sell', links: ['Sell your car', 'Instant valuation', 'Dealer tools', 'Pricing'] },
  { title: 'Company', links: ['About', 'How it works', 'Careers', 'Press'] },
  { title: 'Support', links: ['Help center', 'Buyer protection', 'Contact', 'Terms'] },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t bg-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Link to="/" className="flex items-center gap-2 font-extrabold">
              <Logo /> <span className="text-lg">carro<span style={{ color: 'var(--color-brand-500)' }}>.</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-soft">
              The smartest way to buy and sell cars in Greece. Transparent pricing,
              verified sellers, zero guesswork.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold">{g.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-soft">
                {g.links.map((l) => (
                  <li key={l}>
                    <Link to="/browse" className="transition hover:text-[var(--text)]">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-sm text-faint sm:flex-row sm:items-center">
          <span>© 2026 Carro. A reimagining of the car marketplace.</span>
          <span>Made with care · Athens, Greece</span>
        </div>
      </div>
    </footer>
  )
}
