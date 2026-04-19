import { useState } from 'react'
import { ArrowRight, Key, Mail } from 'lucide-react'
import AuthLayout from './AuthLayout'
import { loginRequest } from '../../api/auth'
import { setSession } from '../../lib/authStorage'

export default function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await loginRequest(email.trim(), password)
      setSession(data.token, data.user)
      onNavigate('landing')
    } catch (err) {
      setError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Identity Verification" subtitle="ENTER CREDENTIALS TO ACCESS SYSTEM">
      {error ? (
        <p className="mb-4 text-sm text-red-400 font-mono border border-red-900/50 bg-red-950/30 px-3 py-2 rounded-sm">
          {error}
        </p>
      ) : null}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-[#A0A0A0] uppercase tracking-wider block">
            Operative Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" size={16} />
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              placeholder="agent@stealth.ops"
              required
              className="w-full bg-[#1C1C1C] border border-[#333] focus:border-[#FF9F1C] rounded-sm py-3 pl-10 pr-4 text-white outline-none transition-colors text-sm font-mono placeholder:text-[#444]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-mono text-[#A0A0A0] uppercase tracking-wider block">
              Passphrase
            </label>
            <button type="button" className="text-[10px] font-mono text-[#FF9F1C] hover:underline">
              RESET_KEY?
            </button>
          </div>
          <div className="relative">
            <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" size={16} />
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(ev) => setPassword(ev.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full bg-[#1C1C1C] border border-[#333] focus:border-[#FF9F1C] rounded-sm py-3 pl-10 pr-4 text-white outline-none transition-colors text-sm font-mono placeholder:text-[#444]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#FF9F1C] hover:bg-[#e08b16] disabled:opacity-60 text-black py-4 font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 mt-4"
        >
          {loading ? 'Authenticating…' : (
            <>
              Authenticate <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-[#333] pt-6">
        <p className="text-xs text-[#A0A0A0]">
          UNREGISTERED OPERATIVE?{' '}
          <button
            type="button"
            onClick={() => onNavigate('signup')}
            className="text-[#FF9F1C] font-bold hover:underline"
          >
            REQUEST CLEARANCE
          </button>
        </p>
      </div>
    </AuthLayout>
  )
}
