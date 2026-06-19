'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function SuperAdminRegisterPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirm_password') as string

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/admin/auth/register', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (data.error) {
        setError(data.error)
      } else {
        router.push('/admin/dashboard')
        router.refresh()
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0700] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#c8a96e]/20 border border-[#c8a96e]/40 mb-4">
            <svg className="w-8 h-8 text-[#c8a96e]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2 21v-2h2V3h14v2h2v14h2v2H2zm4-2h10V5H6v14zm2-2V7h6v10H8zm2-2h2v-6h-2v6z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white font-serif">Coffee Brew</h1>
          <p className="text-[#c8a96e] text-sm mt-1">Super Admin Setup</p>
        </div>

        {/* Register Card */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#c8a96e]" />
            <h2 className="text-xl font-semibold text-white">Create Super Admin Account</h2>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            This is a one-time setup. The Super Admin has full control over the platform.
            You will need the setup key provided during deployment.
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="full_name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="superadmin@coffeebrew.co.za"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">WhatsApp Number</label>
                <input
                  type="tel"
                  name="whatsapp_number"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="+27 82 000 0000"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Password *</label>
                <input
                  type="password"
                  name="password"
                  required
                  minLength={8}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="Minimum 8 characters"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Confirm Password *</label>
                <input
                  type="password"
                  name="confirm_password"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="Repeat your password"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Setup Key *</label>
                <input
                  type="password"
                  name="setup_key"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                  placeholder="Enter the deployment setup key"
                />
                <p className="text-gray-600 text-xs mt-1">
                  Set via SUPER_ADMIN_SETUP_KEY environment variable
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c8a96e] hover:bg-[#b8995e] text-[#0d0700] font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Creating Account...' : 'Create Super Admin Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-500 text-sm">
              Already have an account?{' '}
              <a href="/admin/login" className="text-[#c8a96e] hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
