
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, User, Mail, Lock, Phone } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      })
      navigate('/citizen/dashboard')
    } catch (err: unknown) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || 'Unable to create account.'
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { label: 'Full Name', value: name, change: setName, type: 'text', placeholder: 'Enter your full name', icon: User },
    { label: 'Email Address', value: email, change: setEmail, type: 'email', placeholder: 'Enter your email', icon: Mail },
    { label: 'Phone Number', value: phone, change: setPhone, type: 'tel', placeholder: 'Enter your phone number', icon: Phone },
    { label: 'Password', value: password, change: setPassword, type: 'password', placeholder: 'Create a password', icon: Lock },
    { label: 'Confirm Password', value: confirmPassword, change: setConfirmPassword, type: 'password', placeholder: 'Confirm your password', icon: Lock },
  ]

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142B4A] text-white">
            <Building2 size={28} />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-[#142B4A]">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Join your community with CivicBridge.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => {
            const Icon = field.icon
            return (
              <div key={field.label}>
                <label htmlFor={`register-${field.label}`} className="mb-2 block text-sm font-semibold text-slate-700">
                  {field.label}
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4">
                  <Icon size={18} className="text-slate-400" />
                  <input
                    id={`register-${field.label}`} type={field.type}
                    value={field.value}
                    onChange={(e) => field.change(e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full py-3 outline-none"
                    autoComplete={
                      field.label === 'Password' ? 'new-password' :
                      field.label === 'Confirm Password' ? 'new-password' :
                      field.label === 'Email Address' ? 'email' : 'on'
                    }
                    required={field.label !== 'Phone Number'}
                  />
                </div>
              </div>
            )
          })}

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#142B4A] py-3.5 font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-teal-700">
            Login
          </Link>
        </p>
      </div>
    </main>
  )
}
