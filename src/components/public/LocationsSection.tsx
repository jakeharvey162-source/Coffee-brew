'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react'

interface Location {
  id: string
  name: string
  address: string
  city: string
  phone: string | null
  hours_summary: string | null
  image_url: string | null
}

export default function LocationsSection({ locations, settings }: { locations: Location[], settings: Record<string, string> }) {
  return (
    <section className="py-24 bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Find Us</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif">
            Our Locations
          </h2>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden border border-[#e8ddd5] dark:border-white/10 group"
            >
              <div className="h-48 bg-[#f5ede6] dark:bg-white/5 overflow-hidden">
                {loc.image_url ? (
                  <img src={loc.image_url} alt={loc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-[#c8a96e]/40" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-[#1a0a00] dark:text-white font-bold text-xl mb-3">{loc.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm text-[#6b5c52] dark:text-gray-400">
                    <MapPin className="w-4 h-4 text-[#c8a96e] flex-shrink-0 mt-0.5" />
                    <span>{loc.address}, {loc.city}</span>
                  </div>
                  {loc.hours_summary && (
                    <div className="flex items-center gap-2 text-sm text-[#6b5c52] dark:text-gray-400">
                      <Clock className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                      <span>{loc.hours_summary}</span>
                    </div>
                  )}
                  {loc.phone && (
                    <div className="flex items-center gap-2 text-sm text-[#6b5c52] dark:text-gray-400">
                      <Phone className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                      <a href={`tel:${loc.phone}`} className="hover:text-[#c8a96e] transition-colors">{loc.phone}</a>
                    </div>
                  )}
                </div>
                <Link
                  href="/locations"
                  className="mt-4 flex items-center gap-1 text-[#c8a96e] text-sm font-medium hover:gap-2 transition-all"
                >
                  Get Directions <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
