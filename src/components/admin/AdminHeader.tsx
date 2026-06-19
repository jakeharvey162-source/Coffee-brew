'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, LogOut, Globe, Moon, Sun } from 'lucide-react'
import type { AdminUser } from '@/lib/auth/admin-auth'

interface AdminHeaderProps {
  user: AdminUser
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setLoggingOut(true)
    await fetch('/api/admin/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-gray-500" />
        <a
          href="/"
          target="_blank"
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          View Website
        </a>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#c8a96e] rounded-full" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-gray-800">
          <div className="w-8 h-8 rounded-full bg-[#c8a96e]/20 flex items-center justify-center">
            <span className="text-[#c8a96e] text-xs font-bold">
              {user.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-white text-sm font-medium">{user.full_name || 'Admin'}</p>
            <p className="text-gray-500 text-xs capitalize">{user.role.replace('_', ' ')}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
        </button>
      </div>
    </header>
  )
}
