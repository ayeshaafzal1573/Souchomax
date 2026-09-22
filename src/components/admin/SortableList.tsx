import { useState } from 'react'
import type { ReactNode } from 'react'

export function RowButtons({ onUp, onDown, onRemove }: { onUp: () => void; onDown: () => void; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" onClick={onUp} aria-label="Move up" className="rounded border border-ink-900/15 px-2 py-1 text-xs text-ink-700 hover:bg-ink-900/5">
        ↑
      </button>
      <button type="button" onClick={onDown} aria-label="Move down" className="rounded border border-ink-900/15 px-2 py-1 text-xs text-ink-700 hover:bg-ink-900/5">
        ↓
      </button>
      <button type="button" onClick={onRemove} aria-label="Remove" className="rounded border border-red-200 px-2 py-1 text-xs text-red-600 hover:bg-red-50">
        ✕
      </button>
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-600'

interface SortableListProps<T> {
  items: T[]
  getKey: (item: T, index: number) => string
  onReorder: (from: number, to: number) => void
  render: (item: T, index: number) => ReactNode
  grip?: boolean
  /** Custom drag-handle node rendered in place of the default "⋮⋮" grip. */
  gripNode?: ReactNode
  /** Class applied to each item's wrapper (provides borders/padding). */
  itemClassName?: string
}

/** HTML5-native drag-and-drop ordering. Used for nav links, footer columns, etc. */
export function SortableList<T>({
  items,
  getKey,
  onReorder,
  render,
  grip = true,
  gripNode,
  itemClassName,
}: SortableListProps<T>) {
  const [dragIndex, setDragIndex] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={getKey(item, i)}
          className={`transition-opacity ${dragIndex === i ? 'opacity-40' : ''} ${
            itemClassName ?? 'rounded-lg border border-ink-900/10 bg-white p-2'
          }`}
        >
          <div
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragEnd={() => setDragIndex(null)}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => {
              if (dragIndex === null || dragIndex === i) return
              onReorder(dragIndex, i)
              setDragIndex(i)
            }}
            className={`flex items-center gap-2 ${grip ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {grip &&
              (gripNode ?? (
                <span aria-hidden className="flex items-center select-none text-ink-700/40">
                  ⋮⋮
                </span>
              ))}
            <div className="relative flex-1">{render(item, i)}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export { inputClass }