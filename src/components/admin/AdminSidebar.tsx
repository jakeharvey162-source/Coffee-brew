'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, FileText, Coffee, Image, Calendar, MapPin,
  MessageSquare, Star, HelpCircle, Megaphone, BarChart3, Search,
  Settings, Users, Newspaper, Briefcase, Bot, Layers, Globe,
  ShoppingBag, Video, ChevronLeft, ChevronRight
} from 'lucide-react'
import { useState } from 'react'
import type { AdminUser } from '@/lib/auth/admin-auth'

interface AdminSidebarProps {
  user: AdminUser
}

const navItems = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['super_admin', 'admin', 'editor', 'staff', 'viewer'] },
  { href: '/admin/dashboard/pages', icon: FileText, label: 'Pages', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/landing-pages', icon: Layers, label: 'Landing Pages', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/menus', icon: Coffee, label: 'Menu', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/products', icon: ShoppingBag, label: 'Products', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/blog', icon: Newspaper, label: 'Blog', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/gallery', icon: Image, label: 'Gallery', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/media', icon: Video, label: 'Media Library', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/reservations', icon: Calendar, label: 'Reservations', roles: ['super_admin', 'admin', 'staff'] },
  { href: '/admin/dashboard/events', icon: Calendar, label: 'Events', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/locations', icon: MapPin, label: 'Locations', roles: ['super_admin', 'admin'] },
  { href: '/admin/dashboard/reviews', icon: Star, label: 'Reviews', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/faqs', icon: HelpCircle, label: 'FAQs', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/ads', icon: Megaphone, label: 'Ads', roles: ['super_admin', 'admin'] },
  { href: '/admin/dashboard/careers', icon: Briefcase, label: 'Careers', roles: ['super_admin', 'admin'] },
  { href: '/admin/dashboard/analytics', icon: BarChart3, label: 'Analytics', roles: ['super_admin', 'admin', 'viewer'] },
  { href: '/admin/dashboard/seo', icon: Search, label: 'SEO', roles: ['super_admin', 'admin'] },
  { href: '/admin/dashboard/ai', icon: Bot, label: 'AI Assistant', roles: ['super_admin', 'admin', 'editor'] },
  { href: '/admin/dashboard/users', icon: Users, label: 'Admin Users', roles: ['super_admin'] },
  { href: '/admin/dashboard/settings', icon: Settings, label: 'Settings', roles: ['super_admin'] },
]

export default function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const filteredItems = navItems.filter(item => item.roles.includes(user.role))

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-gray-900 border-r border-gray-800 flex flex-col h-screen overflow-hidden relative"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-800 min-h-[64px]">
        <div className="w-8 h-8 rounded-lg bg-[#c8a96e]/20 border border-[#c8a96e]/40 flex items-center justify-center flex-shrink-0">
          <Coffee className="w-4 h-4 text-[#c8a96e]" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-white font-semibold text-sm">Coffee Brew</p>
            <p className="text-gray-500 text-xs capitalize">{user.role.replace('_', ' ')}</p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-all group ${
                isActive
                  ? 'bg-[#c8a96e]/15 text-[#c8a96e]'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User info */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c8a96e]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#c8a96e] text-xs font-bold">
                {user.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user.full_name || 'Admin'}</p>
              <p className="text-gray-500 text-xs truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-gray-700 border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </motion.aside>
  )
}
