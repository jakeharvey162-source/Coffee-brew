'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageSquare, CheckCircle, Loader2 } from 'lucide-react'

interface Location {
  id: string
  name: string
  address: string
  city: string
  phone: string | null
  email: string | null
  google_maps_url: string | null
  hours_summary: string | null
}

export default function ContactPageClient({ settings, locations }: { settings: Record<string, string>; locations: Location[] }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/contact', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else setSubmitted(true)
    setLoading(false)
  }

  const whatsappNumber = settings.whatsapp_number?.replace(/\s+/g, '').replace('+', '') || ''

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Contact Us</h1>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-[#1a0a00] dark:text-white font-serif mb-6">We&apos;d Love to Hear From You</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Whether you have a question, feedback, or just want to say hello — our team is here for you.
            </p>

            <div className="space-y-4 mb-8">
              {settings.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-[#c8a96e] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#c8a96e]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  {settings.contact_email}
                </a>
              )}
              {settings.contact_phone && (
                <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-[#c8a96e] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#c8a96e]/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#c8a96e]" />
                  </div>
                  {settings.contact_phone}
                </a>
              )}
              {whatsappNumber && (
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-[#c8a96e] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-green-500" />
                  </div>
                  WhatsApp: {settings.whatsapp_number}
                </a>
              )}
            </div>

            {/* Locations */}
            {locations.map(loc => (
              <div key={loc.id} className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-[#e8ddd5] dark:border-gray-800 mb-4">
                <h3 className="text-[#1a0a00] dark:text-white font-semibold mb-2">{loc.name}</h3>
                <div className="space-y-1 text-sm text-gray-500">
                  <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#c8a96e]" />{loc.address}, {loc.city}</p>
                  {loc.phone && <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#c8a96e]" />{loc.phone}</p>}
                  {loc.hours_summary && <p className="text-gray-400 text-xs mt-1">{loc.hours_summary}</p>}
                  {loc.google_maps_url && (
                    <a href={loc.google_maps_url} target="_blank" rel="noopener noreferrer" className="text-[#c8a96e] text-xs hover:underline">View on Google Maps →</a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-[#e8ddd5] dark:border-gray-800 p-8">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#1a0a00] dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-500">We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-2 bg-[#1a0a00] text-[#c8a96e] rounded-lg text-sm font-medium hover:bg-[#2d1a0d] transition-colors">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a0a00] dark:text-white mb-2">Send a Message</h3>
                {error && <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 text-red-600 rounded-lg p-3 text-sm">{error}</div>}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">Name *</label>
                    <input type="text" name="name" required placeholder="Your name"
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#c8a96e]/60" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">Email *</label>
                    <input type="email" name="email" required placeholder="your@email.com"
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#c8a96e]/60" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">Subject</label>
                  <input type="text" name="subject" placeholder="How can we help?"
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#c8a96e]/60" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1.5">Message *</label>
                  <textarea name="message" required rows={5} placeholder="Tell us more..."
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#c8a96e]/60 resize-none" />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full py-4 bg-[#1a0a00] text-[#c8a96e] rounded-xl font-bold hover:bg-[#2d1a0d] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
