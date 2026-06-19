import { MessageSquare } from 'lucide-react'

interface Message {
  id: string
  full_name: string
  email: string
  subject: string
  message: string
  status: string
  created_at: string
}

export default function RecentMessages({ messages }: { messages: Message[] }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Messages</h3>
        <a href="/admin/dashboard/reservations" className="text-[#c8a96e] text-sm hover:underline">
          View all
        </a>
      </div>

      {messages.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-8">No messages yet</p>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-800/50">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{m.full_name}</p>
                <p className="text-gray-400 text-xs truncate">{m.subject || m.message}</p>
                <p className="text-gray-600 text-xs mt-1">{m.email}</p>
              </div>
              {m.status === 'unread' && (
                <div className="w-2 h-2 rounded-full bg-[#c8a96e] flex-shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
