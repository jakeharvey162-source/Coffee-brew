import { format } from 'date-fns'
import { Calendar, Clock, Users } from 'lucide-react'

interface Reservation {
  id: string
  full_name: string
  email: string
  date: string
  time: string
  guest_count: number
  status: string
  created_at: string
}

export default function RecentReservations({ reservations }: { reservations: Reservation[] }) {
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-400',
    confirmed: 'bg-green-500/10 text-green-400',
    cancelled: 'bg-red-500/10 text-red-400',
    completed: 'bg-blue-500/10 text-blue-400',
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Reservations</h3>
        <a href="/admin/dashboard/reservations" className="text-[#c8a96e] text-sm hover:underline">
          View all
        </a>
      </div>

      {reservations.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-8">No reservations yet</p>
      ) : (
        <div className="space-y-3">
          {reservations.map((r) => (
            <div key={r.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50">
              <div className="w-8 h-8 rounded-full bg-[#c8a96e]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-[#c8a96e] text-xs font-bold">
                  {r.full_name.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{r.full_name}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Calendar className="w-3 h-3" />
                    {r.date}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Clock className="w-3 h-3" />
                    {r.time}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Users className="w-3 h-3" />
                    {r.guest_count}
                  </span>
                </div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColors[r.status] || 'bg-gray-700 text-gray-400'}`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
