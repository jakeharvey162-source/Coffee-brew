'use client'

import { motion } from 'framer-motion'
import { BarChart3, Eye, Calendar, MessageSquare, Bot, Megaphone, TrendingUp } from 'lucide-react'
import { format, subDays, eachDayOfInterval } from 'date-fns'

interface AnalyticsClientProps {
  pageViews: Array<{ page_path: string; created_at: string }>
  reservations: Array<{ status: string; created_at: string }>
  messages: Array<{ status: string; created_at: string }>
  aiChats: Array<{ created_at: string }>
  adStats: Array<{ title: string; impressions: number; clicks: number; is_active: boolean }>
}

export default function AnalyticsClient({ pageViews, reservations, messages, aiChats, adStats }: AnalyticsClientProps) {
  const last30Days = eachDayOfInterval({ start: subDays(new Date(), 29), end: new Date() })

  // Page views by day
  const viewsByDay = last30Days.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd')
    const count = pageViews.filter(pv => pv.created_at.startsWith(dayStr)).length
    return { date: format(day, 'MMM d'), count }
  })

  // Top pages
  const pageCounts: Record<string, number> = {}
  pageViews.forEach(pv => {
    pageCounts[pv.page_path] = (pageCounts[pv.page_path] || 0) + 1
  })
  const topPages = Object.entries(pageCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  const maxViews = Math.max(...viewsByDay.map(d => d.count), 1)

  const stats = [
    { label: 'Page Views (30d)', value: pageViews.length, icon: Eye, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Reservations (30d)', value: reservations.length, icon: Calendar, color: 'text-[#c8a96e]', bg: 'bg-[#c8a96e]/10' },
    { label: 'Messages (30d)', value: messages.length, icon: MessageSquare, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'AI Chats (30d)', value: aiChats.length, icon: Bot, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value.toLocaleString()}</p>
            <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Page Views Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#c8a96e]" />
          Page Views — Last 30 Days
        </h3>
        <div className="flex items-end gap-1 h-40">
          {viewsByDay.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
              <div
                className="w-full bg-[#c8a96e]/20 hover:bg-[#c8a96e]/40 rounded-sm transition-colors relative"
                style={{ height: `${(day.count / maxViews) * 100}%`, minHeight: day.count > 0 ? '4px' : '2px' }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {day.count}
                </div>
              </div>
              {i % 5 === 0 && (
                <span className="text-gray-600 text-[10px] rotate-45 origin-left">{day.date}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#c8a96e]" />
            Top Pages
          </h3>
          {topPages.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">No page view data yet</p>
          ) : (
            <div className="space-y-3">
              {topPages.map(([path, count]) => (
                <div key={path} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm truncate">{path}</p>
                    <div className="mt-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#c8a96e] rounded-full"
                        style={{ width: `${(count / topPages[0][1]) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm font-medium flex-shrink-0">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Ad Performance */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-[#c8a96e]" />
            Ad Performance
          </h3>
          {adStats.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">No ads created yet</p>
          ) : (
            <div className="space-y-3">
              {adStats.map((ad, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{ad.title}</p>
                    <p className="text-gray-500 text-xs">
                      {ad.impressions || 0} impressions · {ad.clicks || 0} clicks
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#c8a96e] text-sm font-medium">
                      {ad.impressions > 0 ? `${((ad.clicks / ad.impressions) * 100).toFixed(1)}%` : '—'}
                    </p>
                    <p className="text-gray-600 text-xs">CTR</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reservation Status */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#c8a96e]" />
          Reservation Status Breakdown
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['pending', 'confirmed', 'completed', 'cancelled'].map(status => {
            const count = reservations.filter(r => r.status === status).length
            const colors: Record<string, string> = {
              pending: 'text-yellow-400 bg-yellow-500/10',
              confirmed: 'text-green-400 bg-green-500/10',
              completed: 'text-blue-400 bg-blue-500/10',
              cancelled: 'text-red-400 bg-red-500/10',
            }
            return (
              <div key={status} className={`p-4 rounded-xl ${colors[status]}`}>
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs capitalize opacity-80 mt-1">{status}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
