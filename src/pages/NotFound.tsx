import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-lg place-items-center px-4 py-32 text-center">
      <div className="text-7xl font-extrabold tracking-tight" style={{ color: 'var(--color-brand-500)' }}>404</div>
      <h1 className="mt-3 text-2xl font-bold">This road leads nowhere</h1>
      <p className="mt-2 text-soft">The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-3 font-semibold text-[#04130d]">
        Back home <ArrowRight width={18} height={18} />
      </Link>
    </div>
  )
}
