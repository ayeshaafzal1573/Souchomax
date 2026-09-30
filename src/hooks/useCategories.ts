import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import type { Category } from '@/types/database'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCategories = useCallback(async (signal?: { cancelled: boolean }) => {
    setLoading(true)
    const { data, error } = await supabase.from('categories').select('*').order('name')
    if (signal?.cancelled) return
    if (error) setError(error.message)
    else {
      setCategories(data ?? [])
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    const state = { cancelled: false }
    void fetchCategories(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchCategories])

  useLiveRefresh(() => void fetchCategories(), ['categories', 'products'])

  return { categories, loading, error }
}
