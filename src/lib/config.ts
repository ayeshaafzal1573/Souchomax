// Site-wide config that isn't secret but also isn't schema data.

// TODO: replace with the real Sochmax Kreative WhatsApp Business number,
// digits only with country code (e.g. '15551234567' for +1 555 123 4567).
// The WhatsAppButton stays hidden until this is set to a real number.
export const WHATSAPP_NUMBER = ''

export const CONTACT_EMAIL = 'info@sochmaxkreative.com'
export const FACEBOOK_URL = 'https://www.facebook.com/share/1DJSJfdaEp/?mibextid=wwXIfr'
export const INSTAGRAM_URL = 'https://www.instagram.com/sochmaxkreative?igsi=cnIwOWVqZG04NWEy&utm_source=qr'

// Single source of truth for the canonical host. Google lists the www version,
// so canonical tags, schema and the sitemap all use it. The non-www host must
// 301 to this one at the hosting layer (see deploy/README.md).
export const SITE_URL = 'https://www.sochmaxkreative.com'
export const SITE_NAME = 'Sochmax Kreative'

// One main phone number everywhere (site, schema, Google profile, socials).
export const PHONE_DISPLAY = '(647) 241-6156'
export const PHONE_E164 = '+16472416156'

// Clean profile URLs for structured data `sameAs` (no tracking parameters).
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/sochmaxkreative'

// GTA cities you genuinely serve. Left empty on purpose: fill this in and the
// homepage "Service area" line lists them. Only add cities you really serve.
export const SERVICE_AREA_CITIES: string[] = []
