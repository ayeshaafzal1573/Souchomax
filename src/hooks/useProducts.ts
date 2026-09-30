import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import type { Product, ProductVariant } from '@/types/database'

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'latest'

export interface ProductFilters {
  categorySlug?: string
  material?: string
  size?: string
  color?: string
  sort?: SortOption
  featuredOnly?: boolean
}

export function useProducts(filters: ProductFilters = {}) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { categorySlug, material, size, color, sort = 'default', featuredOnly } = filters

  const fetchProducts = useCallback(
    async (signal?: { cancelled: boolean }) => {
      setLoading(true)

      let query = supabase.from('products').select('*, category:categories(*), variants:product_variants(*)')

      if (categorySlug) {
        const { data: cat } = await supabase.from('categories').select('id').eq('slug', categorySlug).single()
        if (cat) query = query.eq('category_id', cat.id)
      }
      if (featuredOnly) query = query.eq('is_featured', true)

      switch (sort) {
        case 'price-asc':
          query = query.order('base_price', { ascending: true })
          break
        case 'price-desc':
          query = query.order('base_price', { ascending: false })
          break
        case 'latest':
          query = query.order('created_at', { ascending: false })
          break
        default:
          query = query.order('name', { ascending: true })
      }

      const { data, error } = await query
      if (signal?.cancelled) return
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      let results = data ?? []
      // Variant-level filters are applied client-side since they live on a
      // joined child table.
      if (material || size || color) {
        results = results.filter((p) =>
          (p.variants ?? []).some(
            (v: ProductVariant) =>
              (!material || v.material === material) &&
              (!size || v.size === size) &&
              (!color || v.color === color),
          ),
        )
      }

      setProducts(results)
      setError(null)
      setLoading(false)
    },
    [categorySlug, material, size, color, sort, featuredOnly],
  )

  useEffect(() => {
    const state = { cancelled: false }
    void fetchProducts(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchProducts])

  // A product edited in the admin panel must show up here without a reload.
  useLiveRefresh(() => void fetchProducts(), [
    'products',
    'categories',
    'product_variants',
    'product_price_tiers',
  ])

  return { products, loading, error }
}

export function useProduct(slug: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProduct = useCallback(
    async (signal?: { cancelled: boolean }) => {
      if (!slug) return
      setLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select(
          '*, category:categories(*), variants:product_variants(*), price_tiers:product_price_tiers(*), print_locations:print_locations(*), images:product_images(*), bundle_items:bundle_items!bundle_items_bundle_product_id_fkey(*, product:products!bundle_items_product_id_fkey(*))',
        )
        .eq('slug', slug)
        .order('sort_order', { referencedTable: 'product_images' })
        .single()
      if (signal?.cancelled) return
      if (error) setError(error.message)
      else {
        setProduct(data)
        setError(null)
      }
      setLoading(false)
    },
    [slug],
  )

  useEffect(() => {
    const state = { cancelled: false }
    void fetchProduct(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchProduct])

  useLiveRefresh(() => void fetchProduct(), [
    'products',
    'product_variants',
    'product_price_tiers',
    'product_images',
    'print_locations',
    'bundle_items',
  ])

  return { product, loading, error }
}
