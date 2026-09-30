import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import type { Order } from '@/types/database'

/** RLS restricts this to the current user's own orders unless the caller is an admin. */
export function useOrders(userId?: string) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(
    async (signal?: { cancelled: boolean }) => {
      setLoading(true)

      let query = supabase
        .from('orders')
        .select('*, items:order_items(*, product:products(*))')
        .order('created_at', { ascending: false })
      if (userId) query = query.eq('user_id', userId)

      const { data, error } = await query
      if (signal?.cancelled) return
      if (!error) setOrders(data ?? [])
      setLoading(false)
    },
    [userId],
  )

  useEffect(() => {
    const state = { cancelled: false }
    void fetchOrders(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchOrders])

  // An admin marking an order shipped or adding tracking must appear on the
  // customer's account page without a manual reload.
  useLiveRefresh(() => void fetchOrders(), ['orders'])

  return { orders, loading }
}
