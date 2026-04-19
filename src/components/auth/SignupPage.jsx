import { useState } from 'react'
import { ArrowRight, Key, Mail, User } from 'lucide-react'
import AuthLayout from './AuthLayout'
import { signupRequest } from '../../api/auth'
import { setSession } from '../../lib/authStorage'

export default function SignupPage({ onNavigate }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!agreed) {
      setError('Confirm terms to continue.')
      return
    }
    setLoading(true)
    try {
      const data = await signupRequest({
        email: email.trim(),
        password,
        name: name.trim() || undefined,
      })
      setSession(data.token, data.user)
      onNavigate('landing')
    } catch (err) {
      setError(err.message || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Initialize Account" subtitle="GENERATE NEW ENCRYPTION KEYS">
      {error ? (
        <p className="mb-4 text-sm text-red-400 font-mono border border-red-900/50 bg-red-950/30 px-3 py-2 rounded-sm">
          {error}
        </p>
      ) : null}

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-[#A0A0A0] uppercase tracking-wider block">
            Codename / Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" size={16} />
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(ev) => setName(ev.target.value)}
              placeholder="GHOST_LEAD"
              className="w-full bg-[#1C1C1C] border border-[#333] focus:border-[#FF9F1C] rounded-sm py-3 pl-10 pr-4 text-white outline-none transition-colors text-sm font-mono placeholder:text-[#444]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-mono text-[#A0A0A0] uppercase tracking-wider block">
            Secure Email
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
          <label className="text-[10px] font-mono text-[#A0A0A0] uppercase tracking-wider block">
            Master Passphrase
          </label>
          <div className="relative">
            <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" size={16} />
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(ev) => setPassword(ev.target.value)}
              placeholder="Min 6 characters (Devise default)"
              required
              minLength={6}
              className="w-full bg-[#1C1C1C] border border-[#333] focus:border-[#FF9F1C] rounded-sm py-3 pl-10 pr-4 text-white outline-none transition-colors text-sm font-mono placeholder:text-[#444]"
            />
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(ev) => setAgreed(ev.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border border-[#444] bg-[#1C1C1C] text-[#FF9F1C] focus:ring-[#FF9F1C] focus:ring-offset-0"
            />
            <span className="text-xs text-[#A0A0A0] leading-relaxed">
              I AGREE TO THE{' '}
              <span className="text-[#FF9F1C] hover:underline">TERMS OF SERVICE</span> AND ACKNOWLEDGE
              THAT DATA IS E2E ENCRYPTED AND CANNOT BE RECOVERED IF KEYS ARE LOST.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#FF9F1C] hover:bg-[#e08b16] disabled:opacity-60 text-black py-4 font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 mt-2"
        >
          {loading ? 'Creating account…' : (
            <>
              Generate Keys <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-[#333] pt-6">
        <p className="text-xs text-[#A0A0A0]">
          ALREADY POSSESS CLEARANCE?{' '}
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="text-[#FF9F1C] font-bold hover:underline"
          >
            AUTHENTICATE
          </button>
        </p>
      </div>
    </AuthLayout>
  )
}
