// Hand-written types mirroring supabase/migrations/*.sql.
// If the schema changes, update these alongside the migrations.

import type { OrderItemCustomization, CartLineCustomizationInput } from './customization'

export type Role = 'customer' | 'admin'

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  default_customizable: boolean
  created_at: string
}

export interface Product {
  id: string
  category_id: string
  name: string
  slug: string
  description: string | null
  base_price: number
  compare_at_price: number | null
  turnaround: string | null
  image_url: string | null
  is_featured: boolean
  is_customizable: boolean
  is_bundle: boolean
  created_at: string
  // populated via joins in some queries
  category?: Category
  variants?: ProductVariant[]
  print_locations?: PrintLocation[]
  price_tiers?: PriceTier[]
  images?: ProductImage[]
  bundle_items?: BundleItem[]
}

export interface BundleItem {
  id: string
  bundle_product_id: string
  product_id: string
  quantity: number
  sort_order: number
  product?: Product
}

export interface ProductImage {
  id: string
  product_id: string
  url: string
  sort_order: number
}

export interface PrintLocation {
  id: string
  product_id: string
  name: string
  mockup_image_url: string | null
  area_x: number
  area_y: number
  area_width: number
  area_height: number
  fee: number
  sort_order: number
  is_active: boolean
  created_at: string
}

export interface PriceTier {
  id: string
  product_id: string
  min_qty: number
  unit_price: number
}

export interface ProductVariant {
  id: string
  product_id: string
  size: string | null
  color: string | null
  material: string | null
  price_override: number | null
  sku: string | null
  stock_qty: number
}

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  role: Role
  is_corporate: boolean
  business_name: string | null
  discount_percent: number
  created_at: string
}

export interface SavedDesign {
  id: string
  user_id: string
  product_id: string
  variant_id: string | null
  quantity: number
  customization: CartLineCustomizationInput
  created_at: string
  product?: Product
}

export type OrderStatus = 'pending' | 'paid' | 'fulfilled' | 'cancelled'

export interface Order {
  id: string
  user_id: string | null
  stripe_session_id: string | null
  status: OrderStatus
  total: number
  shipping_address: Record<string, unknown> | null
  tracking_number: string | null
  tracking_url: string | null
  created_at: string
  items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  variant_id: string | null
  quantity: number
  unit_price: number
  customization: OrderItemCustomization | null
  product?: Product
  variant?: ProductVariant
}

export type QuoteStatus = 'new' | 'contacted' | 'closed'

export interface QuoteRequest {
  id: string
  name: string
  email: string
  phone: string | null
  product_type: string
  quantity: number | null
  message: string | null
  file_url: string | null
  status: QuoteStatus
  created_at: string
}

export interface Testimonial {
  id: string
  name: string
  quote: string
  rating: number
}
