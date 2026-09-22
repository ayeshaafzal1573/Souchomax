import type { SectionField, SectionType, SectionTypeMeta } from '@/types/builder'

const text = (key: string, label: string, hint?: string): SectionField => ({ key, label, type: 'text', hint })
const textarea = (key: string, label: string): SectionField => ({ key, label, type: 'textarea' })
const number = (key: string, label: string): SectionField => ({ key, label, type: 'number' })
const boolean = (key: string, label: string, hint?: string): SectionField => ({ key, label, type: 'boolean', hint })
const select = (key: string, label: string, options: string[]): SectionField => ({ key, label, type: 'select', options })
const image = (key: string, label: string): SectionField => ({ key, label, type: 'image' })
const links = (key: string, label: string): SectionField => ({ key, label, type: 'links' })
const textList = (key: string, label: string, hint?: string): SectionField => ({ key, label, type: 'text_list', hint })
const cards = (key: string, label: string, cardFields: SectionField[]): SectionField => ({
  key,
  label,
  type: 'cards',
  cardFields: cardFields as { key: string; label: string; type: 'text' | 'textarea' | 'image' | 'number' | 'boolean' | 'select' }[],
})

const iconField: SectionField = { key: 'icon', label: 'Icon', type: 'select' }
const cardTitle: SectionField = { key: 'title', label: 'Title', type: 'text' }
const cardDesc: SectionField = { key: 'desc', label: 'Description', type: 'textarea' }

export const SECTION_META: Record<SectionType, SectionTypeMeta> = {
  hero: {
    type: 'hero',
    label: 'Hero Banner',
    description: 'Big opening banner with headline, buttons and image.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Headline'),
      textarea('body', 'Subtext'),
      image('imageUrl', 'Image'),
      text('imageAlt', 'Image alt text'),
      boolean('imageAsBackground', 'Use image as full-width background'),
      select('bg', 'Background', ['white', 'dark', 'cream']),
      links('buttons', 'Buttons'),
      cards('trustLine', 'Trust points (optional)', [iconField, cardTitle, cardDesc]),
    ],
  },
  categories: {
    type: 'categories',
    label: 'Categories',
    description: 'A grid of shop categories pulled from the catalog.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      text('subtitle', 'Subtitle'),
      textList('categorySlugs', 'Category slugs', 'One per line (e.g. apparel). Leave empty to show all.'),
    ],
  },
  featured_products: {
    type: 'featured_products',
    label: 'Featured Products',
    description: 'Products marked "Featured" in the admin panel.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      text('subtitle', 'Subtitle'),
      number('limit', 'Number of products'),
      boolean('showViewAll', 'Show "View All Products" link'),
    ],
  },
  recent_work: {
    type: 'recent_work',
    label: 'Recent Work',
    description: 'A grid of portfolio images with captions.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      cards('items', 'Work items', [image('image', 'Image'), text('category', 'Category'), cardTitle]),
      boolean('showViewAll', 'Show "View Full Portfolio" link'),
      text('viewAllTo', 'View all link (URL)'),
    ],
  },
  testimonials: {
    type: 'testimonials',
    label: 'Customer Reviews',
    description: 'Customer reviews managed on the Reviews admin page.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      text('subtitle', 'Subtitle'),
      number('limit', 'Number of reviews'),
    ],
  },
  trust_strip: {
    type: 'trust_strip',
    label: 'Trust Strip',
    description: 'A thin dark strip of short headline phrases.',
    fields: [textList('strip', 'Phrases', 'One per line.')],
  },
  text_image: {
    type: 'text_image',
    label: 'Text + Image',
    description: 'Two-column layout with copy on one side and an image on the other.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      textarea('body', 'Body'),
      textarea('body2', 'Body (continued)'),
      image('imageUrl', 'Image'),
      text('imageAlt', 'Image alt text'),
      select('imageSide', 'Image side', ['left', 'right']),
      select('bg', 'Background', ['white', 'dark', 'cream']),
      links('buttons', 'Buttons'),
    ],
  },
  icon_cards: {
    type: 'icon_cards',
    label: 'Icon Cards',
    description: 'A row of cards, each with an icon/emoji, title and description.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      text('subtitle', 'Subtitle'),
      select('bg', 'Background', ['white', 'dark', 'cream']),
      number('columns', 'Columns (2–4)'),
      cards('cards', 'Cards', [iconField, cardTitle, cardDesc]),
      text('buttonLabel', 'Button label'),
      text('buttonTo', 'Button link'),
    ],
  },
  quote_form: {
    type: 'quote_form',
    label: 'Quote Request Form',
    description: 'The custom-order quote form, with optional intro copy.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      textarea('body', 'Body'),
      textarea('body2', 'Body (continued)'),
      text('buttonLabel', 'Button label'),
      text('buttonTo', 'Button link'),
    ],
  },
  contact_info: {
    type: 'contact_info',
    label: 'Contact Details',
    description: 'Phone, email and social links from Site Settings. No fields to edit here.',
    fields: [],
  },
  cta: {
    type: 'cta',
    label: 'Call To Action',
    description: 'A centred heading with a button, ideal for the end of a page.',
    fields: [
      text('title', 'Title'),
      textarea('body', 'Body'),
      text('buttonLabel', 'Button label'),
      text('buttonTo', 'Button link'),
      select('bg', 'Background', ['white', 'dark', 'cream']),
    ],
  },
  rich_text: {
    type: 'rich_text',
    label: 'Rich Text',
    description: 'A simple text block with optional buttons. Good for policy pages.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      textarea('body', 'Body'),
      textarea('body2', 'Body (continued)'),
      select('align', 'Alignment', ['center', 'left']),
      select('bg', 'Background', ['white', 'dark', 'cream']),
      links('buttons', 'Buttons'),
    ],
  },
  spacer: {
    type: 'spacer',
    label: 'Spacer',
    description: 'Adds vertical breathing room.',
    fields: [number('height', 'Height (px)')],
  },
  faq: {
    type: 'faq',
    label: 'FAQ',
    description: 'A question & answer accordion — great for FAQs and service pages.',
    fields: [
      text('eyebrow', 'Eyebrow'),
      text('title', 'Title'),
      textarea('subtitle', 'Subtitle'),
      select('bg', 'Background', ['white', 'dark', 'cream']),
      cards(
        'faqs',
        'Question & answer',
        [text('q', 'Question'), textarea('a', 'Answer')] as SectionField[],
      ),
    ],
  },
}

export const SECTION_TYPES = Object.keys(SECTION_META) as SectionType[]