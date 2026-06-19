'use client'

import { motion } from 'framer-motion'
import { Plus, Coffee, Image, Newspaper, Calendar, Users, Bot, Megaphone } from 'lucide-react'

interface QuickActionsProps {
  userRole: string
}

export default function QuickActions({ userRole }: QuickActionsProps) {
  const actions = [
    { label: 'Add Menu Item', icon: Coffee, href: '/admin/dashboard/menus?action=new', color: 'text-[#c8a96e]', bg: 'bg-[#c8a96e]/10' },
    { label: 'Upload Media', icon: Image, href: '/admin/dashboard/media?action=upload', color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'New Blog Post', icon: Newspaper, href: '/admin/dashboard/blog?action=new', color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'View Reservations', icon: Calendar, href: '/admin/dashboard/reservations', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'AI Assistant', icon: Bot, href: '/admin/dashboard/ai', color: 'text-pink-400', bg: 'bg-pink-500/10' },
    { label: 'Create Ad', icon: Megaphone, href: '/admin/dashboard/ads?action=new', color: 'text-orange-400', bg: 'bg-orange-500/10', superAdminOnly: true },
    { label: 'Manage Users', icon: Users, href: '/admin/dashboard/users', color: 'text-red-400', bg: 'bg-red-500/10', superAdminOnly: true },
  ]

  const visibleActions = actions.filter(a => !a.superAdminOnly || userRole === 'super_admin')

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {visibleActions.map((action, i) => (
          <motion.a
            key={action.label}
            href={action.href}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-colors group text-center"
          >
            <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center`}>
              <action.icon className={`w-5 h-5 ${action.color}`} />
            </div>
            <span className="text-gray-400 text-xs group-hover:text-white transition-colors leading-tight">
              {action.label}
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  )
}
