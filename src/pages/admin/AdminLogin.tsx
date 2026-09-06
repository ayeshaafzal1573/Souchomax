import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'
import { PasswordInput } from '@/components/PasswordInput'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget)
    const { data, error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    })
    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single()
    setLoading(false)
    if (profile?.role !== 'admin') {
      setError('This account does not have admin access.')
      await supabase.auth.signOut()
      return
    }
    navigate('/admin')
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-24">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Admin Sign In</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input name="email" type="email" placeholder="Email" required className="w-full rounded-lg border border-ink-900/15 px-3 py-2" />
        <PasswordInput name="password" placeholder="Password" required autoComplete="current-password" />
        <div className="text-right">
          <Link to="/forgot-password" className="text-xs font-medium text-brand-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-ink-900 px-6 py-2.5 font-medium text-white hover:bg-ink-700 disabled:opacity-50"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
      <p className="mt-4 text-xs text-ink-700">
        First time? Sign up normally, then flip your profile's <code>role</code> to <code>admin</code> in
        the Supabase table editor — see the README.
      </p>
    </div>
  )
}
