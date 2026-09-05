import { supabaseConfigured } from '@/lib/supabaseClient'

export function SupabaseSetupBanner() {
  if (supabaseConfigured) return null

  return (
    <div className="bg-amber-100 px-4 py-3 text-center text-sm font-medium text-amber-900">
      No Supabase connection configured — copy <code>.env.example</code> to <code>.env</code>, fill in your
      Supabase URL/anon key, and restart <code>npm run dev</code>. See README.md.
    </div>
  )
}
