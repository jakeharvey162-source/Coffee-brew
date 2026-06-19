'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, MessageCircle } from 'lucide-react'

export default function ReservationCTA({ settings }: { settings: Record<string, string> }) {
  const whatsappNumber = settings.whatsapp_number?.replace(/\s+/g, '').replace('+', '') || ''

  return (
    <section className="py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-[#1a0a00]/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Reserve Your Experience
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-white font-serif leading-tight mb-6">
            Book Your Table<br />
            <span className="text-[#c8a96e]">Today</span>
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Whether it&apos;s a quiet morning brew, a business meeting, or a special celebration — we&apos;ll make it unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservations"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#c8a96e] text-[#0d0700] rounded-lg font-bold text-lg hover:bg-[#b8995e] transition-all transform hover:scale-105"
            >
              <Calendar className="w-5 h-5" />
              Reserve a Table
            </Link>
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi! I'd like to make a reservation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#25D366] text-white rounded-lg font-bold text-lg hover:bg-[#20bd5a] transition-all transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
