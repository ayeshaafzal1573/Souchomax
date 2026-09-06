import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'
import { PasswordInput } from '@/components/PasswordInput'

export default function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget)
    const { error } = await supabase.auth.signUp({
      email: String(form.get('email')),
      password: String(form.get('password')),
      options: { data: { full_name: String(form.get('fullName')) } },
    })
    setLoading(false)
    if (error) setError(error.message)
    else navigate('/account')
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Create Account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input name="fullName" placeholder="Full name" required className="w-full rounded-lg border border-ink-900/15 px-3 py-2" />
        <input name="email" type="email" placeholder="Email" required className="w-full rounded-lg border border-ink-900/15 px-3 py-2" />
        <PasswordInput name="password" placeholder="Password" minLength={6} required autoComplete="new-password" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brand-600 px-6 py-2.5 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          {loading ? 'Creating account…' : 'Sign Up'}
        </button>
      </form>
      <p className="mt-4 text-sm text-ink-700">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-brand-600 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
