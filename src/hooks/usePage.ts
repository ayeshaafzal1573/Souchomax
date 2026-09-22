import { useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '@/lib/supabaseClient'
import type { Page } from '@/types/builder'

export function usePage(slug: string | undefined) {
  const [page, setPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setPage(null)
    setMissing(false)
    if (!slug || !supabaseConfigured) {
      setMissing(true)
      setLoading(false)
      return
    }
    supabase
      .from('pages')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled) return
        if (data && (data as Page).published) setPage(data as Page)
        else setMissing(true)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  return { page, loading, missing }
}