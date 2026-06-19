import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'

export const metadata: Metadata = {
  title: 'Admin Panel - Coffee Brew',
  description: 'Coffee Brew Admin Dashboard',
  robots: 'noindex, nofollow',
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Public admin routes that don't require auth
  return (
    <div className="min-h-screen bg-gray-950">
      {children}
    </div>
  )
}
