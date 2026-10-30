import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'
import { PasswordInput } from '@/components/PasswordInput'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = new FormData(e.currentTarget)
    const password = String(form.get('password'))
    const confirm = String(form.get('confirm'))
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (error) {
      setError(
        error.message.toLowerCase().includes('session')
          ? 'This reset link has expired or was already used. Request a new one below.'
          : error.message,
      )
      return
    }
    setDone(true)
    setTimeout(() => navigate('/account'), 1500)
  }

  if (done) {
    return (
      <div className="mx-auto max-w-sm px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Password Updated</h1>
        <p className="mt-3 text-sm text-ink-700">Redirecting you to your account…</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Set A New Password</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <PasswordInput name="password" placeholder="New password" minLength={6} required autoComplete="new-password" />
        <PasswordInput name="confirm" placeholder="Confirm new password" minLength={6} required autoComplete="new-password" />
        {error && (
          <p className="text-sm text-red-600">
            {error}{' '}
            <Link to="/forgot-password" className="underline">
              Request a new link
            </Link>
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brand-600 px-6 py-2.5 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          {loading ? 'Saving…' : 'Update Password'}
        </button>
      </form>
    </div>
  )
}
