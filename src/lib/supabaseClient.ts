import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!supabaseConfigured) {
  // Don't let a missing .env crash the whole app with an uncaught error —
  // fall back to a syntactically valid placeholder URL so createClient()
  // succeeds; every actual request will then fail gracefully and surface
  // through each hook's normal error state instead of a blank white screen.
  console.error(
    'Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and fill it in ' +
      '(run `supabase start` for local values, or use your hosted project\'s API settings).',
  )
}

export const supabase = createClient(
  supabaseUrl || 'http://127.0.0.1:54321',
  supabaseAnonKey || 'placeholder-anon-key',
)
