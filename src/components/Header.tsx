import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { Logo, Heart, Scale, Sun, Moon, Search } from './Icons'
import { useState } from 'react'

export default function Header() {
  const { saved, compare, theme, toggleTheme } = useStore()
  const nav = useNavigate()
  const [q, setQ] = useState('')

  const go = (e: React.FormEvent) => {
    e.preventDefault()
    nav(`/browse?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <Logo />
          <span className="text-lg">carro<span style={{ color: 'var(--color-brand-500)' }}>.</span></span>
        </Link>

        <form onSubmit={go} className="relative ml-2 hidden flex-1 md:block">
          <Search width={18} height={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try “hybrid SUV under €25k near Athens”"
            className="w-full rounded-xl border surface-2 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[var(--color-brand-500)]"
          />
        </form>

        <nav className="ml-auto flex items-center gap-1">
          <Link to="/browse" className="hidden rounded-lg px-3 py-2 text-sm font-medium text-soft transition hover:text-[var(--text)] sm:block">
            Browse
          </Link>
          <Link to="/compare" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-soft transition hover:text-[var(--text)]" aria-label="Compare">
            <Scale width={20} height={20} />
            {compare.length > 0 && <Badge>{compare.length}</Badge>}
          </Link>
          <Link to="/saved" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-soft transition hover:text-[var(--text)]" aria-label="Saved">
            <Heart width={20} height={20} />
            {saved.length > 0 && <Badge>{saved.length}</Badge>}
          </Link>
          <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-lg text-soft transition hover:text-[var(--text)]" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun width={20} height={20} /> : <Moon width={20} height={20} />}
          </button>
          <Link to="/sell" className="ml-1 hidden rounded-lg bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-[#04130d] transition hover:bg-[var(--color-brand-400)] sm:block">
            Sell your car
          </Link>
        </nav>
      </div>
    </header>
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-brand-500)] px-1 text-[10px] font-bold text-[#04130d]">
      {children}
    </span>
  )
}
