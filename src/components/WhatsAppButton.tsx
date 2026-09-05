import { WHATSAPP_NUMBER } from '@/lib/config'

export function WhatsAppButton() {
  // Hidden until a real WhatsApp Business number is configured — a fake/dead
  // link never ships live. See src/lib/config.ts.
  if (!WHATSAPP_NUMBER) return null

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-2xl text-brand-200 shadow-lg transition-transform hover:scale-105"
    >
      <span aria-hidden>💬</span>
    </a>
  )
}
