import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import type { Order } from '@/types/database'

/** RLS restricts this to the current user's own orders unless the caller is an admin. */
export function useOrders(userId?: string) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    let query = supabase
      .from('orders')
      .select('*, items:order_items(*, product:products(*))')
      .order('created_at', { ascending: false })
    if (userId) query = query.eq('user_id', userId)

    query.then(({ data, error }) => {
      if (cancelled) return
      if (!error) setOrders(data ?? [])
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [userId])

  return { orders, loading }
}
