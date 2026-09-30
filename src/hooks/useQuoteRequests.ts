import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh, notifyDataChanged } from '@/lib/liveData'
import type { QuoteRequest, QuoteStatus } from '@/types/database'

export function useQuoteRequests() {
  const [requests, setRequests] = useState<QuoteRequest[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async (signal?: { cancelled: boolean }) => {
    setLoading(true)
    const { data } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })
    if (signal?.cancelled) return
    setRequests(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    const state = { cancelled: false }
    void refresh(state)
    return () => {
      state.cancelled = true
    }
  }, [refresh])

  // A quote submitted through the public form should appear in this admin list
  // without the operator having to hit refresh.
  useLiveRefresh(() => void refresh(), ['quote_requests'])

  async function updateStatus(id: string, status: QuoteStatus) {
    await supabase.from('quote_requests').update({ status }).eq('id', id)
    notifyDataChanged('quote_requests')
    await refresh()
  }

  return { requests, loading, refresh, updateStatus }
}
