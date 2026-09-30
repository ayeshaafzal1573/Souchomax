import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'
import type { Profile } from '@/types/database'

export default function AdminCustomers() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [drafts, setDrafts] = useState<Record<string, { business_name: string; discount_percent: string }>>({})

  async function refresh() {
    setLoading(true)
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    setProfiles(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  function draftFor(p: Profile) {
    return drafts[p.id] ?? { business_name: p.business_name ?? '', discount_percent: String(p.discount_percent) }
  }

  async function toggleCorporate(p: Profile) {
    const { error } = await supabase.from('profiles').update({ is_corporate: !p.is_corporate }).eq('id', p.id)
    if (error) {
      console.error('Could not update customer:', error.message)
      return
    }
    notifyDataChanged('profiles')
    refresh()
  }

  async function saveDraft(p: Profile) {
    const draft = draftFor(p)
    await supabase
      .from('profiles')
      .update({
        business_name: draft.business_name || null,
        discount_percent: Number(draft.discount_percent) || 0,
      })
      .eq('id', p.id)
    refresh()
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-2xl font-semibold text-ink-900">Customers</h1>
      <p className="mt-1 text-sm text-ink-700">
        Mark an account as corporate/business to give it a standing discount on every order.
      </p>

      {loading ? (
        <p className="mt-6 text-ink-700">Loading…</p>
      ) : profiles.length === 0 ? (
        <p className="mt-6 text-ink-700">No customer accounts yet.</p>
      ) : (
        <div className="mt-6 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
          {profiles.map((p) => {
            const draft = draftFor(p)
            return (
              <div key={p.id} className="flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-[180px] flex-1">
                  <p className="font-medium text-ink-900">{p.full_name || p.email || p.id.slice(0, 8)}</p>
                  <p className="text-xs text-ink-700">{p.email}</p>
                </div>
                <label className="flex items-center gap-2 text-sm text-ink-900">
                  <input type="checkbox" checked={p.is_corporate} onChange={() => toggleCorporate(p)} />
                  Corporate
                </label>
                {p.is_corporate && (
                  <>
                    <input
                      placeholder="Business name"
                      value={draft.business_name}
                      onChange={(e) =>
                        setDrafts((prev) => ({ ...prev, [p.id]: { ...draft, business_name: e.target.value } }))
                      }
                      className="w-40 rounded-lg border border-ink-900/15 px-2 py-1.5 text-sm"
                    />
                    <div className="flex items-center gap-1 text-sm">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={draft.discount_percent}
                        onChange={(e) =>
                          setDrafts((prev) => ({ ...prev, [p.id]: { ...draft, discount_percent: e.target.value } }))
                        }
                        className="w-16 rounded-lg border border-ink-900/15 px-2 py-1.5 text-center"
                      />
                      <span className="text-ink-700">% off</span>
                    </div>
                    <button
                      onClick={() => saveDraft(p)}
                      className="rounded-full bg-brand-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
                    >
                      Save
                    </button>
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}
    </AdminLayout>
  )
}
