import { useRef, useState } from 'react'
import { uploadToStorage } from '@/lib/storage'
import { iconOptions, moveItem } from '@/types/builder'
import type { BuilderSection, SectionField } from '@/types/builder'
import { SECTION_META } from './sectionMeta'

const inputClass =
  'w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-600'

function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-700">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-ink-700/60">{hint}</p>}
    </div>
  )
}

function RowButtons({ onUp, onDown, onRemove }: { onUp: () => void; onDown: () => void; onRemove: () => void }) {
  return (
    <div className="flex gap-1.5">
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

function ImageControl({ value, onChange }: { value: string | undefined; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setUploading(true)
    setError(null)
    try {
      const url = await uploadToStorage('site-assets', file, 'pages')
      onChange(url)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label className="cursor-pointer rounded-full bg-ink-900/5 px-3 py-1.5 text-xs font-medium text-ink-900 hover:bg-ink-900/10">
          Upload…
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void handleFile(e.target.files?.[0])
              if (inputRef.current) inputRef.current.value = ''
            }}
          />
        </label>
        {value && (
          <span className="text-xs text-ink-700/60">
            {uploading ? 'Uploading…' : 'or paste a URL below.'}
          </span>
        )}
      </div>
      <div className="flex items-start gap-3">
        {value && (
          <img src={value} alt="" className="h-12 w-12 shrink-0 rounded-md border border-ink-900/10 object-cover" />
        )}
        <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… or /image.png" className={inputClass} />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}

function LinksControl({ value, onChange }: { value?: { label: string; to: string }[] | null; onChange: (v: { label: string; to: string }[]) => void }) {
  const items = value ?? []
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={item.label}
            onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
            placeholder="Label"
            className={`${inputClass} w-40`}
          />
          <input
            value={item.to}
            onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)))}
            placeholder="/page-url"
            className={inputClass}
          />
          <RowButtons
            onUp={() => onChange(moveItem(items, i, i - 1))}
            onDown={() => onChange(moveItem(items, i, i + 1))}
            onRemove={() => onChange(items.filter((_, j) => j !== i))}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { label: '', to: '/' }])}
        className="rounded-full border border-brand-600 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50"
      >
        + Add button
      </button>
    </div>
  )
}

function TextListControl({ value, onChange }: { value?: string[] | null; onChange: (v: string[]) => void }) {
  const items = value ?? []
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={item}
            onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))}
            className={inputClass}
          />
          <RowButtons
            onUp={() => onChange(moveItem(items, i, i - 1))}
            onDown={() => onChange(moveItem(items, i, i + 1))}
            onRemove={() => onChange(items.filter((_, j) => j !== i))}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, ''])}
        className="rounded-full border border-brand-600 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50"
      >
        + Add line
      </button>
    </div>
  )
}

function CardsControl({ field, value, onChange }: { field: SectionField & { type: 'cards' }; value?: unknown[] | null; onChange: (v: unknown[]) => void }) {
  const items = (value ?? []) as Record<string, unknown>[]
  const sub = field.cardFields

  function patch(vi: number, key: string, v: unknown) {
    onChange(items.map((card, j) => (j === vi ? { ...card, [key]: v } : card)))
  }

  return (
    <div className="space-y-4">
      {items.map((card, i) => (
        <div key={i} className="rounded-xl border border-ink-900/10 bg-cream-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <FieldLabel label={`${field.label} #${i + 1}`} />
            <RowButtons
              onUp={() => onChange(moveItem(items, i, i - 1))}
              onDown={() => onChange(moveItem(items, i, i + 1))}
              onRemove={() => onChange(items.filter((_, j) => j !== i))}
            />
          </div>
          <div className="space-y-3">
            {sub.map((f) => (
              <div key={f.key}>
                <FieldLabel label={f.label} hint={f.hint} />
                <div className="mt-1">
                  <CardSubField field={f} value={card[f.key]} onChange={(v) => patch(i, f.key, v)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, {}])}
        className="rounded-full border border-brand-600 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50"
      >
        + Add {field.label.toLowerCase()}
      </button>
    </div>
  )
}

function CardSubField({
  field,
  value,
  onChange,
}: {
  field: { key: string; label: string; type: string; options?: string[] }
  value: unknown
  onChange: (v: unknown) => void
}) {
  const stringValue = typeof value === 'string' ? value : value == null ? '' : String(value)
  switch (field.type) {
    case 'image':
      return <ImageControl value={stringValue} onChange={onChange} />
    case 'textarea':
      return <textarea value={stringValue} onChange={(e) => onChange(e.target.value)} rows={3} className={inputClass} />
    case 'number':
      return (
        <input
          type="number"
          value={stringValue}
          onChange={(e) => onChange(e.target.value ? Number(e.target.value) : '')}
          className={inputClass}
        />
      )
    case 'boolean':
      return (
        <label className="flex items-center gap-2 text-sm text-ink-900">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4" />
          Enabled
        </label>
      )
    case 'select':
      return (
        <select value={stringValue} onChange={(e) => onChange(e.target.value)} className={inputClass}>
          <option value="">—</option>
          {iconOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )
    default:
      return <input value={stringValue} onChange={(e) => onChange(e.target.value)} className={inputClass} />
  }
}

export function SectionEditor({
  section,
  onChange,
}: {
  section: BuilderSection
  onChange: (patch: Partial<BuilderSection>) => void
}) {
  const meta = SECTION_META[section.type]
  if (!meta) return <p className="text-sm text-ink-700">Unknown section type.</p>

  if (meta.fields.length === 0) {
    return (
      <p className="rounded-lg bg-cream-50 p-4 text-sm text-ink-700">
        This section has no editable fields — it pulls its content automatically (e.g. from Site Settings or the catalog).
      </p>
    )
  }

  return (
    <div className="space-y-5">
      {meta.fields.map((field) => {
        const value = section[field.key as keyof BuilderSection]
        function patch(v: unknown) {
          onChange({ [field.key]: v } as Partial<BuilderSection>)
        }
        return (
          <div key={field.key}>
            <FieldLabel label={field.label} hint={field.hint} />
            <div className="mt-1.5">
              {(field.type === 'text' || field.type === 'select') && (
                field.type === 'select' ? (
                  <select
                    value={typeof value === 'string' ? value : ''}
                    onChange={(e) => patch(e.target.value)}
                    className={inputClass}
                  >
                    {(field as { options?: string[] }).options?.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={typeof value === 'string' ? value : ''}
                    onChange={(e) => patch(e.target.value)}
                    className={inputClass}
                  />
                )
              )}
              {field.type === 'textarea' && (
                <textarea
                  value={typeof value === 'string' ? value : ''}
                  onChange={(e) => patch(e.target.value)}
                  rows={3}
                  className={inputClass}
                />
              )}
              {field.type === 'number' && (
                <input
                  type="number"
                  value={typeof value === 'number' ? value : ''}
                  onChange={(e) => patch(e.target.value ? Number(e.target.value) : '')}
                  className={inputClass}
                />
              )}
              {field.type === 'boolean' && (
                <label className="flex items-center gap-2 text-sm text-ink-900">
                  <input type="checkbox" checked={Boolean(value)} onChange={(e) => patch(e.target.checked)} className="h-4 w-4" />
                  Enabled
                </label>
              )}
              {field.type === 'image' && (
                <ImageControl value={typeof value === 'string' ? value : undefined} onChange={(v) => patch(v)} />
              )}
              {field.type === 'links' && (
                <LinksControl value={Array.isArray(value) ? (value as { label: string; to: string }[]) : []} onChange={(v) => patch(v)} />
              )}
              {field.type === 'text_list' && (
                <TextListControl value={Array.isArray(value) ? (value as string[]) : []} onChange={(v) => patch(v)} />
              )}
              {field.type === 'cards' && (
                <CardsControl field={field} value={Array.isArray(value) ? (value as unknown[]) : []} onChange={(v) => patch(v)} />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}