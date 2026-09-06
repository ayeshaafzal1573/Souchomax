import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_COMPARE = 4

interface CompareState {
  productIds: string[]
  toggle: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  has: (id: string) => boolean
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (id) =>
        set((state) => {
          if (state.productIds.includes(id)) {
            return { productIds: state.productIds.filter((p) => p !== id) }
          }
          if (state.productIds.length >= MAX_COMPARE) return state
          return { productIds: [...state.productIds, id] }
        }),
      remove: (id) => set((state) => ({ productIds: state.productIds.filter((p) => p !== id) })),
      clear: () => set({ productIds: [] }),
      has: (id) => get().productIds.includes(id),
    }),
    { name: 'sochmax-compare' },
  ),
)

export { MAX_COMPARE }
