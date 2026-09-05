import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, ProductVariant } from '@/types/database'
import type { CartLineCustomizationInput } from '@/types/customization'

export interface CartLine {
  productId: string
  variantId: string | null
  name: string
  variantLabel: string | null
  unitPrice: number
  image: string | null
  quantity: number
  customization: CartLineCustomizationInput | null
}

interface CartState {
  lines: CartLine[]
  addItem: (product: Product, variant: ProductVariant | null, quantity: number, unitPriceOverride?: number) => void
  addCustomizedItem: (
    product: Product,
    variant: ProductVariant | null,
    quantity: number,
    unitPrice: number,
    customization: CartLineCustomizationInput,
  ) => void
  removeLine: (key: string) => void
  setQuantity: (key: string, quantity: number) => void
  clear: () => void
  totalItems: () => number
  totalPrice: () => number
}

function variantLabel(variant: ProductVariant | null): string | null {
  if (!variant) return null
  return [variant.size, variant.color, variant.material].filter(Boolean).join(' / ') || null
}

/**
 * Stable per-line identity. Two customized lines on the same product/variant
 * (different designs) must never merge or collide on remove/quantity — the
 * customization sessionId disambiguates them; plain lines have none.
 */
export function lineKey(line: Pick<CartLine, 'productId' | 'variantId' | 'customization'>): string {
  return `${line.productId}:${line.variantId ?? ''}:${line.customization?.sessionId ?? ''}`
}

function locationFeesTotal(customization: CartLineCustomizationInput | null): number {
  if (!customization) return 0
  return customization.locations.reduce((sum, loc) => sum + loc.feeSnapshot, 0)
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      addItem: (product, variant, quantity, unitPriceOverride) =>
        set((state) => {
          const variantId = variant?.id ?? null
          const existing = state.lines.find(
            (l) => l.productId === product.id && l.variantId === variantId && !l.customization,
          )
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l === existing ? { ...l, quantity: l.quantity + quantity } : l,
              ),
            }
          }
          return {
            lines: [
              ...state.lines,
              {
                productId: product.id,
                variantId,
                name: product.name,
                variantLabel: variantLabel(variant),
                unitPrice: unitPriceOverride ?? variant?.price_override ?? product.base_price,
                image: product.image_url,
                quantity,
                customization: null,
              },
            ],
          }
        }),
      // Customized lines are always appended as their own line — two customers'
      // designs on the "same" product/variant are never mergeable.
      addCustomizedItem: (product, variant, quantity, unitPrice, customization) =>
        set((state) => ({
          lines: [
            ...state.lines,
            {
              productId: product.id,
              variantId: variant?.id ?? null,
              name: product.name,
              variantLabel: variantLabel(variant),
              unitPrice,
              image: customization.locations[0]?.previewImageUrl ?? product.image_url,
              quantity,
              customization,
            },
          ],
        })),
      removeLine: (key) =>
        set((state) => ({
          lines: state.lines.filter((l) => lineKey(l) !== key),
        })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) => (lineKey(l) === key ? { ...l, quantity: Math.max(1, quantity) } : l)),
        })),
      clear: () => set({ lines: [] }),
      totalItems: () => get().lines.reduce((sum, l) => sum + l.quantity, 0),
      totalPrice: () =>
        get().lines.reduce(
          (sum, l) => sum + l.quantity * (l.unitPrice + locationFeesTotal(l.customization)),
          0,
        ),
    }),
    { name: 'sochmax-cart' },
  ),
)
