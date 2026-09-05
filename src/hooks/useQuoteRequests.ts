import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import type { QuoteRequest, QuoteStatus } from '@/types/database'

export function useQuoteRequests() {
  const [requests, setRequests] = useState<QuoteRequest[]>([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    setLoading(true)
    const { data } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })
    setRequests(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  async function updateStatus(id: string, status: QuoteStatus) {
    await supabase.from('quote_requests').update({ status }).eq('id', id)
    refresh()
  }

  return { requests, loading, refresh, updateStatus }
}
