import { Link } from 'react-router-dom'
import { useRobots } from '@/hooks/usePageMeta'

export default function NotFound() {
  useRobots('noindex, follow')
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-brand-600">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900">Page Not Found</h1>
      <p className="mt-2 text-ink-700">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/shop"
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
        >
          Shop Products
        </Link>
        <Link
          to="/"
          className="rounded-full border border-ink-900 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink-900 hover:border-brand-600 hover:text-brand-600"
        >
          Back To Home
        </Link>
      </div>
    </div>
  )
}
