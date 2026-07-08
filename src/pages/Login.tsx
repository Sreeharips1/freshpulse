import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Waves, Mail, Lock, ArrowRight } from 'lucide-react'
import type { AuthUser, UserRole } from '@/types'

interface LoginProps {
  onLogin: (user: AuthUser) => void
}

// NOTE: This is a mock login. Role is derived from the email prefix
// purely for demo purposes. Replace with real Cognito/Auth wiring later —
// the backend should return the user's role, this page should never
// expose a role picker to the user.
function resolveRole(email: string): UserRole {
  const prefix = email.split('@')[0].toLowerCase()
  if (prefix.includes('transport')) return 'transportation'
  if (prefix.includes('warehouse')) return 'warehouse'
  if (prefix.includes('retail')) return 'retailer'
  return 'manufacturer'
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const role = resolveRole(email || 'manufacturer@freshpulse.io')
    const user: AuthUser = {
      name: email ? email.split('@')[0] : 'Demo User',
      email: email || 'manufacturer@freshpulse.io',
      role,
      companyName: 'FreshPulse Cold Chain Pvt. Ltd.',
    }
    onLogin(user)
    navigate(`/${role}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-brand-500 flex items-center justify-center mb-4 shadow-glow">
            <Waves size={24} className="text-white" strokeWidth={2} />
          </div>
          <h1 className="font-display text-xl font-semibold text-ink-100 tracking-tight">FreshPulse</h1>
          <p className="text-xs text-ink-500 mt-1 tracking-wide">Cold Chain Intelligence Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="panel p-7 flex flex-col gap-5">
          <div>
            <p className="text-sm font-medium text-ink-100">Sign in</p>
            <p className="text-xs text-ink-500 mt-1">Access your operations dashboard.</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-ink-300">Work email</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manufacturer@freshpulse.io"
                className="input-field pl-9"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs text-ink-300">Password</label>
              <button type="button" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-9"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary flex items-center justify-center gap-2 mt-2">
            Sign in
            <ArrowRight size={15} />
          </button>

          <p className="text-[11px] text-ink-500 text-center leading-relaxed">
            Demo tip: use an email starting with "transport", "warehouse", or "retail" to preview
            that role's dashboard. Any other email loads the Manufacturer view.
          </p>
        </form>
      </div>
    </div>
  )
}
