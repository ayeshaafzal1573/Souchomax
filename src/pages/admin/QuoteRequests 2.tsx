import { AdminLayout } from '@/components/AdminLayout'
import { useQuoteRequests } from '@/hooks/useQuoteRequests'
import type { QuoteStatus } from '@/types/database'
import { supabase } from '@/lib/supabaseClient'

const STATUSES: QuoteStatus[] = ['new', 'contacted', 'closed']
const STATUS_STYLES: Record<QuoteStatus, string> = {
  new: 'bg-brand-50 text-brand-700',
  contacted: 'bg-blue-100 text-blue-700',
  closed: 'bg-ink-900/10 text-ink-700',
}

export default function AdminQuoteRequests() {
  const { requests, loading, updateStatus } = useQuoteRequests()

  async function fileLink(path: string) {
    const { data } = await supabase.storage.from('quote-uploads').createSignedUrl(path, 60 * 5)
    if (data?.signedUrl) window.open(data.signedUrl, '_blank')
  }

  return (
    <AdminLayout>
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-900">Quote Requests</h1>
      {loading ? (
        <p className="text-ink-700">Loading…</p>
      ) : requests.length === 0 ? (
        <p className="text-ink-700">No quote requests yet.</p>
      ) : (
        <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
          {requests.map((r) => (
            <div key={r.id} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="flex flex-wrap items-center gap-2 font-medium text-ink-900">
                    {r.name} · {r.product_type}
                    {r.quantity ? ` · qty ${r.quantity}` : ''}
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[r.status]}`}>
                      {r.status}
                    </span>
                  </p>
                  <p className="text-sm text-ink-700">
                    {r.email} {r.phone && `· ${r.phone}`} · {new Date(r.created_at).toLocaleString()}
                  </p>
                </div>
                <select
                  value={r.status}
                  onChange={(e) => updateStatus(r.id, e.target.value as QuoteStatus)}
                  className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-sm capitalize"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              {r.message && <p className="mt-2 text-sm text-ink-700">{r.message}</p>}
              {r.file_url && (
                <button
                  onClick={() => fileLink(r.file_url!)}
                  className="mt-2 text-sm font-medium text-brand-600 hover:underline"
                >
                  View uploaded file →
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}
