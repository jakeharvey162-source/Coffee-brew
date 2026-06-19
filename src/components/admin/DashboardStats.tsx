'use client'

import { motion } from 'framer-motion'
import { Calendar, MessageSquare, Coffee, Newspaper, Image, Users } from 'lucide-react'

interface StatsProps {
  stats: {
    pendingReservations: number
    unreadMessages: number
    menuItems: number
    blogPosts: number
    galleryItems: number
    adminUsers: number
  }
  userRole: string
}

export default function DashboardStats({ stats, userRole }: StatsProps) {
  const cards = [
    {
      label: 'Pending Reservations',
      value: stats.pendingReservations,
      icon: Calendar,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      href: '/admin/dashboard/reservations',
    },
    {
      label: 'Unread Messages',
      value: stats.unreadMessages,
      icon: MessageSquare,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      href: '/admin/dashboard/reservations',
    },
    {
      label: 'Menu Items',
      value: stats.menuItems,
      icon: Coffee,
      color: 'text-[#c8a96e]',
      bg: 'bg-[#c8a96e]/10',
      href: '/admin/dashboard/menus',
    },
    {
      label: 'Blog Posts',
      value: stats.blogPosts,
      icon: Newspaper,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      href: '/admin/dashboard/blog',
    },
    {
      label: 'Gallery Items',
      value: stats.galleryItems,
      icon: Image,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      href: '/admin/dashboard/gallery',
    },
    {
      label: 'Admin Users',
      value: stats.adminUsers,
      icon: Users,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      href: '/admin/dashboard/users',
      superAdminOnly: true,
    },
  ]

  const visibleCards = cards.filter(c => !c.superAdminOnly || userRole === 'super_admin')

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {visibleCards.map((card, i) => (
        <motion.a
          key={card.label}
          href={card.href}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors group"
        >
          <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
            <card.icon className={`w-5 h-5 ${card.color}`} />
          </div>
          <p className="text-2xl font-bold text-white">{card.value}</p>
          <p className="text-gray-500 text-xs mt-1">{card.label}</p>
        </motion.a>
      ))}
    </div>
  )
}
