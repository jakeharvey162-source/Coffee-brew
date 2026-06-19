'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, MapPin, CheckCircle, Loader2 } from 'lucide-react'

interface Location {
  id: string
  name: string
  city: string
}

export default function ReservationsClient({ locations, settings }: { locations: Location[]; settings: Record<string, string> }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/reservations', {
      method: 'POST',
      body: formData,
    })
    const data = await res.json()

    if (data.error) {
      setError(data.error)
    } else {
      setSubmitted(true)
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-[#1a0a00] dark:text-white font-serif mb-3">Reservation Received!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Thank you for your reservation. We&apos;ll confirm your booking via email or phone shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-3 bg-[#1a0a00] text-[#c8a96e] rounded-lg font-semibold hover:bg-[#2d1a0d] transition-colors"
          >
            Make Another Reservation
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      {/* Hero */}
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Reserve</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-4">Book a Table</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Secure your spot for an unforgettable coffee experience.
          </p>
        </motion.div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-2xl border border-[#e8ddd5] dark:border-gray-800 p-8 shadow-sm"
        >
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg p-4 mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">First Name *</label>
                <input type="text" name="first_name" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Last Name *</label>
                <input type="text" name="last_name" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder="Doe" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                <input type="email" name="email" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone *</label>
                <input type="tel" name="phone" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder="+27 82 000 0000" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  <Calendar className="inline w-3.5 h-3.5 mr-1" />Date *
                </label>
                <input type="date" name="date" required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  <Clock className="inline w-3.5 h-3.5 mr-1" />Time *
                </label>
                <select name="time" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                  <option value="">Select time</option>
                  {['07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  <Users className="inline w-3.5 h-3.5 mr-1" />Guests *
                </label>
                <select name="guests" required
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                  <option value="10+">10+ Guests (Group)</option>
                </select>
              </div>
              {locations.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    <MapPin className="inline w-3.5 h-3.5 mr-1" />Location
                  </label>
                  <select name="location_id"
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                    <option value="">Any location</option>
                    {locations.map(loc => (
                      <option key={loc.id} value={loc.id}>{loc.name} — {loc.city}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Special Requests</label>
              <textarea name="notes" rows={3}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                placeholder="Dietary requirements, celebrations, seating preferences..." />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#1a0a00] text-[#c8a96e] rounded-xl font-bold text-lg hover:bg-[#2d1a0d] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
              ) : (
                <><Calendar className="w-5 h-5" /> Confirm Reservation</>
              )}
            </button>

            <p className="text-center text-gray-400 text-xs">
              By submitting, you agree to our{' '}
              <a href="/terms" className="text-[#c8a96e] hover:underline">Terms</a> and{' '}
              <a href="/privacy" className="text-[#c8a96e] hover:underline">Privacy Policy</a>.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
