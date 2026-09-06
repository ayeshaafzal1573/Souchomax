import { Link, useLocation } from 'react-router-dom'
import { useCompareStore } from '@/store/compareStore'

export function CompareBar() {
  const productIds = useCompareStore((s) => s.productIds)
  const clear = useCompareStore((s) => s.clear)
  const location = useLocation()

  if (productIds.length === 0 || location.pathname === '/compare') return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/10 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-ink-900">
          {productIds.length} product{productIds.length > 1 ? 's' : ''} selected to compare
        </p>
        <div className="flex items-center gap-3">
          <button onClick={clear} className="text-sm font-medium text-ink-700 hover:text-red-600">
            Clear
          </button>
          <Link
            to="/compare"
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
          >
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  )
}
