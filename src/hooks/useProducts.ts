import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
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

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    async function run() {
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
      if (cancelled) return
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
      setLoading(false)
    }

    run()
    return () => {
      cancelled = true
    }
  }, [categorySlug, material, size, color, sort, featuredOnly])

  return { products, loading, error }
}

export function useProduct(slug: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setLoading(true)
    supabase
      .from('products')
      .select(
        '*, category:categories(*), variants:product_variants(*), price_tiers:product_price_tiers(*), print_locations:print_locations(*), images:product_images(*), bundle_items:bundle_items!bundle_items_bundle_product_id_fkey(*, product:products!bundle_items_product_id_fkey(*))',
      )
      .eq('slug', slug)
      .order('sort_order', { referencedTable: 'product_images' })
      .single()
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) setError(error.message)
        else setProduct(data)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  return { product, loading, error }
}
