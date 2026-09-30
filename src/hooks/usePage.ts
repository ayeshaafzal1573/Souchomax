import { useCallback, useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '@/lib/supabaseClient'
import type { Page } from '@/types/builder'

export function usePage(slug: string | undefined) {
  const [page, setPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)
  // A failed query is not the same as "no such page". Swallowing the error made
  // every fetch problem look like a 404, which hid real problems.
  const [error, setError] = useState<string | null>(null)

  const fetchPage = useCallback(
    async (signal?: { cancelled: boolean }) => {
      setLoading(true)
      setError(null)
      if (!slug || !supabaseConfigured) {
        setPage(null)
        setMissing(true)
        setLoading(false)
        return
      }
      const { data, error: err } = await supabase
        .from('pages')
        .select('*')
        .eq('slug', slug)
        .maybeSingle()
      if (signal?.cancelled) return
      if (err) {
        // `maybeSingle` also errors when more than one row matches, so a slug
        // clash must not be reported as a missing page.
        setError(err.message)
        setPage(null)
        setMissing(false)
        setLoading(false)
        return
      }
      if (data && (data as Page).published) {
        setPage(data as Page)
        setMissing(false)
      } else {
        setPage(null)
        setMissing(true)
      }
      setLoading(false)
    },
    [slug],
  )

  useEffect(() => {
    const state = { cancelled: false }
    void fetchPage(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchPage])

  // Re-check when the tab regains focus. A page saved in the admin panel (often a
  // different tab) otherwise keeps showing the previously fetched copy.
  useEffect(() => {
    if (!slug || !supabaseConfigured) return
    const onVisible = () => {
      if (document.visibilityState === 'visible') void fetchPage()
    }
    window.addEventListener('focus', onVisible)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('focus', onVisible)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [slug, fetchPage])

  return { page, loading, missing, error }
}