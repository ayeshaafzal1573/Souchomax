// Types for the WordPress-style site builder: admin-controlled site settings
// and content pages composed of ordered, draggable sections.

export type SectionType =
  | 'hero'
  | 'categories'
  | 'featured_products'
  | 'recent_work'
  | 'testimonials'
  | 'trust_strip'
  | 'text_image'
  | 'icon_cards'
  | 'quote_form'
  | 'contact_info'
  | 'cta'
  | 'rich_text'
  | 'faq'
  | 'spacer'

export type SectionBg = 'white' | 'dark' | 'cream'
export type ImageSide = 'left' | 'right'
export type IconName =
  | 'map'
  | 'cart'
  | 'users'
  | 'chat'
  | 'spark'
  | 'shield'
  | 'star'
  | 'truck'
  | 'phone'
  | 'leaf'
  | 'bolt'
  | 'palette'
  | 'check'
  | 'clock'
  | 'gift'

export interface SectionButton {
  label: string
  to: string
}

export interface BuilderCard {
  icon?: string
  title: string
  desc: string
}

export interface WorkItem {
  image?: string
  category?: string
  title: string
}

// A single content section on a page. Most fields are optional and only used
// by the section types that read them.
export interface BuilderSection {
  id: string
  type: SectionType
  eyebrow?: string
  title?: string
  subtitle?: string
  body?: string
  body2?: string
  align?: 'left' | 'center'
  bg?: SectionBg
  dark?: boolean
  buttons?: SectionButton[]
  imageUrl?: string
  imageAlt?: string
  imageSide?: ImageSide
  imageAsBackground?: boolean
  trustLine?: BuilderCard[]
  categorySlugs?: string[]
  limit?: number
  columns?: number
  showViewAll?: boolean
  viewAllTo?: string
  items?: WorkItem[]
  cards?: BuilderCard[]
  strip?: string[]
  buttonLabel?: string
  buttonTo?: string
  height?: number
  faqs?: { q: string; a: string }[]
}

export interface Page {
  id: string
  slug: string
  title: string
  meta_description: string | null
  published: boolean
  sections: BuilderSection[]
  created_at: string
  updated_at: string
}

export interface NavLinkItem {
  to: string
  label: string
  end?: boolean
}

export interface FooterLink {
  to: string
  label: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface SiteColors {
  primary: string
}

export interface SiteSettings {
  id: string
  site_name: string
  announcement_text: string | null
  logo_url: string
  nav_links: NavLinkItem[]
  quote_button_label: string
  quote_button_to: string
  footer_blurb: string | null
  footer_columns: FooterColumn[]
  footer_socials: { label: string; href: string }[]
  footer_popular: FooterLink[]
  contact_email: string | null
  contact_phone: string | null
  contact_whatsapp: string
  contact_address: string | null
  colors: SiteColors
  updated_at: string
}

// Used for the schema-driven section editor.
export type SimpleFieldType = 'text' | 'textarea' | 'image' | 'number' | 'boolean' | 'select'

export interface SimpleField {
  key: string
  label: string
  type: SimpleFieldType
  options?: string[]
  hint?: string
}

export interface CardListField {
  key: string
  label: string
  type: 'cards'
  hint?: string
  cardFields: {
    key: string
    label: string
    type: 'text' | 'textarea' | 'image' | 'number' | 'boolean' | 'select'
    options?: string[]
    hint?: string
  }[]
}

export interface LinkListField {
  key: string
  label: string
  type: 'links'
  hint?: string
}

export interface TextListField {
  key: string
  label: string
  type: 'text_list'
  hint?: string
}

export type SectionField = SimpleField | CardListField | LinkListField | TextListField

/** Editor schema + palette metadata for each section type. */
export interface SectionTypeMeta {
  type: SectionType
  label: string
  description: string
  fields: SectionField[]
}

export const NAMED_ICONS: IconName[] = [
  'map',
  'cart',
  'users',
  'chat',
  'spark',
  'shield',
  'star',
  'truck',
  'phone',
  'leaf',
  'bolt',
  'palette',
  'check',
  'clock',
  'gift',
]

export const iconValues: string[] = [
  ...NAMED_ICONS,
  '🛍️',
  '📤',
  '👁️',
  '✅',
  '⚡',
  '🤝',
  '📈',
  '🛒',
  '🎨',
  '📊',
]

export const iconOptions = iconValues.map((v) => ({ value: v, label: v }))

// Bubble sort-reorder helpers used by both the nav editor and section editor.
export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function newSectionId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `sec-${Math.random().toString(36).slice(2, 10)}`
}