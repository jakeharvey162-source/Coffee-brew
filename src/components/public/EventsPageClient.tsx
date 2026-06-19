'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'
import { format } from 'date-fns'

interface Event {
  id: string
  title: string
  description: string | null
  image_url: string | null
  event_date: string
  event_time: string | null
  location_name: string | null
  capacity: number | null
  price: number | null
  registration_url: string | null
}

export default function EventsPageClient({ events }: { events: Event[] }) {
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">What&apos;s On</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Upcoming Events</h1>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {events.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No upcoming events. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-[#e8ddd5] dark:border-gray-800 overflow-hidden flex flex-col md:flex-row"
              >
                {event.image_url && (
                  <div className="md:w-64 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                    <img src={event.image_url} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="text-[#1a0a00] dark:text-white font-bold text-xl">{event.title}</h2>
                    {event.price !== null && (
                      <span className="text-[#c8a96e] font-bold flex-shrink-0">{event.price === 0 ? 'Free' : `R${event.price}`}</span>
                    )}
                  </div>
                  {event.description && <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#c8a96e]" />{format(new Date(event.event_date), 'EEEE, MMMM d, yyyy')}</span>
                    {event.event_time && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#c8a96e]" />{event.event_time}</span>}
                    {event.location_name && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#c8a96e]" />{event.location_name}</span>}
                    {event.capacity && <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[#c8a96e]" />Limited to {event.capacity} guests</span>}
                  </div>
                  {event.registration_url && (
                    <a href={event.registration_url} target="_blank" rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center px-6 py-2.5 bg-[#1a0a00] text-[#c8a96e] rounded-lg text-sm font-semibold hover:bg-[#2d1a0d] transition-colors">
                      Register Now
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
