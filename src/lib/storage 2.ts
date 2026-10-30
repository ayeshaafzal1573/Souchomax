import { supabase } from './supabaseClient'

/**
 * Uploads a file to a public Supabase Storage bucket under a UUID-namespaced
 * path and returns its public URL. Shared by the customizer (design-uploads),
 * the admin mockup-image field, and can replace the ad-hoc upload in
 * QuoteForm.tsx (quote-uploads) if that's ever generalized.
 */
export async function uploadToStorage(bucket: string, file: File, pathPrefix: string): Promise<string> {
  const ext = file.name.split('.').pop() || 'bin'
  const path = `${pathPrefix}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(path, file)
  if (error) throw error
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

/** Uploads a canvas-exported PNG (data URL) to a public bucket, returns its public URL. */
export async function uploadDataUrlToStorage(bucket: string, dataUrl: string, pathPrefix: string): Promise<string> {
  const blob = await (await fetch(dataUrl)).blob()
  const path = `${pathPrefix}/${crypto.randomUUID()}.png`
  const { error } = await supabase.storage.from(bucket).upload(path, blob, { contentType: 'image/png' })
  if (error) throw error
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}
