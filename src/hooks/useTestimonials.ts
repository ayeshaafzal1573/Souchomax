import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import type { Testimonial } from '@/types/database'

/** Loads reviews and keeps them in sync with the admin panel. */
export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchTestimonials = useCallback(async (signal?: { cancelled: boolean }) => {
    setLoading(true)
    const { data, error } = await supabase.from('testimonials').select('*')
    if (signal?.cancelled) return
    if (error) setError(error.message)
    else {
      setTestimonials(data ?? [])
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    const state = { cancelled: false }
    void fetchTestimonials(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchTestimonials])

  useLiveRefresh(() => void fetchTestimonials(), ['testimonials'])

  return { testimonials, loading, error }
}
