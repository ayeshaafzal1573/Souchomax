import type { ReactNode } from 'react'
import { Icon } from './icons'
import type { ComponentProps } from 'react'

/*
 * Shared UI primitives for the WordPress-style admin panel.
 * Kept intentionally small: buttons, cards, fields, badges, toggles,
 * an empty state and a friendly confirm dialog for non-technical users.
 */

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'subtle'

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white shadow-sm hover:bg-brand-700 focus-visible:outline-brand-600',
  secondary:
    'border border-ink-900/15 bg-white text-ink-900 hover:border-ink-900/30 hover:bg-cream-50 focus-visible:outline-brand-600',
  ghost: 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900 focus-visible:outline-brand-600',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:outline-red-600',
  subtle: 'bg-brand-50 text-brand-700 hover:bg-brand-100 focus-visible:outline-brand-600',
}

export function Button({
  variant = 'primary',
  icon,
  className = '',
  children,
  ...rest
}: {
  variant?: Variant
  icon?: ComponentProps<typeof Icon>['name']
  className?: string
  children: ReactNode
} & ComponentProps<'button'>) {
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
    </button>
  )
}

export function IconButton({
  label,
  icon,
  tone = 'default',
  className = '',
  ...rest
}: {
  label: string
  icon: ComponentProps<typeof Icon>['name']
  tone?: 'default' | 'danger'
  className?: string
} & ComponentProps<'button'>) {
  const toneClass =
    tone === 'danger'
      ? 'text-ink-700 hover:bg-red-50 hover:text-red-600'
      : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
  return (
    <button
      {...rest}
      title={label}
      aria-label={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${toneClass} ${className}`}
    >
      <Icon name={icon} className="h-4 w-4" />
    </button>
  )
}

type BadgeTone = 'green' | 'gray' | 'brand' | 'red' | 'blue' | 'amber'

const BADGES: Record<BadgeTone, string> = {
  green: 'bg-green-100 text-green-800',
  gray: 'bg-ink-900/5 text-ink-700',
  brand: 'bg-brand-50 text-brand-700',
  red: 'bg-red-100 text-red-700',
  blue: 'bg-blue-100 text-blue-700',
  amber: 'bg-amber-100 text-amber-800',
}

export function Badge({
  tone = 'gray',
  className = '',
  children,
}: {
  tone?: BadgeTone
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label?: string
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2">
      <span
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault()
            onChange(!checked)
          }
        }}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? 'bg-brand-600' : 'bg-ink-900/15'
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
          }`}
          style={{ height: 18, width: 18 }}
        />
      </span>
      {label && <span className="text-sm text-ink-900">{label}</span>}
    </label>
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-900">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-relaxed text-ink-700/70">{hint}</span>}
    </label>
  )
}

export function Card({
  title,
  description,
  icon,
  children,
  className = '',
  id,
}: {
  title?: string
  description?: string
  icon?: ComponentProps<typeof Icon>['name']
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={`rounded-xl border border-ink-900/10 bg-white shadow-sm ${className}`}
    >
      {(title || description) && (
        <header className="flex items-start gap-2.5 border-b border-ink-900/10 px-5 py-4">
          {icon && (
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Icon name={icon} className="h-4 w-4" />
            </span>
          )}
          <div>
            {title && <h2 className="text-base font-semibold text-ink-900">{title}</h2>}
            {description && <p className="mt-0.5 max-w-2xl text-sm leading-relaxed text-ink-700/80">{description}</p>}
          </div>
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  )
}

export function PageHeader({
  title,
  description,
  actions,
  backLabel = 'Back',
  onBack,
}: {
  title: string
  description?: string
  actions?: ReactNode
  backLabel?: string
  onBack?: () => void
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-brand-600"
          >
            <Icon name="arrowLeft" className="h-4 w-4" />
            {backLabel}
          </button>
        )}
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink-900">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-700/80">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ComponentProps<typeof Icon>['name']
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-ink-900/15 bg-white px-6 py-14 text-center">
      {icon && (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <Icon name={icon} className="h-6 w-6" />
        </span>
      )}
      <h3 className="mt-4 text-base font-semibold text-ink-900">{title}</h3>
      {description && (
        <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-ink-700/75">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/** Friendly, WordPress-style modal confirmation. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Yes, delete it',
  cancelLabel = 'Keep it',
  tone = 'danger',
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'primary'
  onConfirm: () => void
  onCancel: () => void
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-900/50" onClick={onCancel} />
      <div className="animate-pop-in relative w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              tone === 'danger' ? 'bg-red-100 text-red-600' : 'bg-brand-50 text-brand-600'
            }`}
          >
            <Icon name={tone === 'danger' ? 'warning' : 'check'} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink-900">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-700/80">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={tone} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}