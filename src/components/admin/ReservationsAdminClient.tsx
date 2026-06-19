'use client'

import { useState } from 'react'
import { Calendar, Clock, Users, Phone, Mail, MapPin } from 'lucide-react'
import { format } from 'date-fns'

interface Reservation {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  notes: string | null
  status: string
  created_at: string
  locations: { name: string } | null
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-400',
  confirmed: 'bg-green-500/10 text-green-400',
  completed: 'bg-blue-500/10 text-blue-400',
  cancelled: 'bg-red-500/10 text-red-400',
  no_show: 'bg-gray-500/10 text-gray-400',
}

export default function ReservationsAdminClient({ reservations: initial }: { reservations: Reservation[] }) {
  const [reservations, setReservations] = useState(initial)
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter)

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/reservations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setReservations(reservations.map(r => r.id === id ? { ...r, status } : r))
    }
  }

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              filter === s ? 'bg-[#c8a96e] text-[#0d0700]' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {s === 'all' ? `All (${reservations.length})` : `${s} (${reservations.filter(r => r.status === s).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No reservations found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(res => (
            <div key={res.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white font-semibold">{res.first_name} {res.last_name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColors[res.status] || 'bg-gray-700 text-gray-400'}`}>
                      {res.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#c8a96e]" />{format(new Date(res.date), 'MMM d, yyyy')}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#c8a96e]" />{res.time}</span>
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#c8a96e]" />{res.guests} guests</span>
                    {res.locations && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#c8a96e]" />{res.locations.name}</span>}
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-gray-500">
                    <a href={`mailto:${res.email}`} className="flex items-center gap-1 hover:text-[#c8a96e]"><Mail className="w-3 h-3" />{res.email}</a>
                    <a href={`tel:${res.phone}`} className="flex items-center gap-1 hover:text-[#c8a96e]"><Phone className="w-3 h-3" />{res.phone}</a>
                  </div>
                  {res.notes && <p className="text-gray-500 text-xs mt-2 italic">&ldquo;{res.notes}&rdquo;</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  {res.status === 'pending' && (
                    <button onClick={() => updateStatus(res.id, 'confirmed')}
                      className="px-3 py-1.5 bg-green-500/10 text-green-400 rounded-lg text-xs font-medium hover:bg-green-500/20 transition-colors">
                      Confirm
                    </button>
                  )}
                  {['pending', 'confirmed'].includes(res.status) && (
                    <button onClick={() => updateStatus(res.id, 'cancelled')}
                      className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-lg text-xs font-medium hover:bg-red-500/20 transition-colors">
                      Cancel
                    </button>
                  )}
                  {res.status === 'confirmed' && (
                    <button onClick={() => updateStatus(res.id, 'completed')}
                      className="px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-500/20 transition-colors">
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
