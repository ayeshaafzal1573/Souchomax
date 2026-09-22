import { useSiteSettings } from '@/lib/siteSettings'

export function WhatsAppButton() {
  const { settings } = useSiteSettings()
  const number = settings.contact_whatsapp
  // Hidden until a real WhatsApp Business number is configured — a fake/dead
  // link never ships live. Set it under Admin → Site Settings → Contact.
  if (!number) return null

  return (
    <a
      href={`https://wa.me/${number.trim()}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-2xl text-brand-200 shadow-lg transition-transform hover:scale-105"
    >
      <span aria-hidden>💬</span>
    </a>
  )
}