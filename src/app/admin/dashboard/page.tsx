import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import DashboardStats from '@/components/admin/DashboardStats'
import RecentReservations from '@/components/admin/RecentReservations'
import RecentMessages from '@/components/admin/RecentMessages'
import QuickActions from '@/components/admin/QuickActions'

export default async function DashboardPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()

  // Fetch stats
  const [
    { count: reservationsCount },
    { count: messagesCount },
    { count: menuItemsCount },
    { count: blogPostsCount },
    { count: galleryCount },
    { count: usersCount },
  ] = await Promise.all([
    supabase.from('reservations').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('status', 'unread'),
    supabase.from('menu_items').select('*', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
    supabase.from('gallery_items').select('*', { count: 'exact', head: true }),
    supabase.from('admin_users').select('*', { count: 'exact', head: true }),
  ])

  const { data: recentReservations } = await supabase
    .from('reservations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: recentMessages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = {
    pendingReservations: reservationsCount || 0,
    unreadMessages: messagesCount || 0,
    menuItems: menuItemsCount || 0,
    blogPosts: blogPostsCount || 0,
    galleryItems: galleryCount || 0,
    adminUsers: usersCount || 0,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {user.full_name?.split(' ')[0] || 'Admin'} 👋
        </h1>
        <p className="text-gray-400 mt-1">Here&apos;s what&apos;s happening with your coffee shop today.</p>
      </div>

      <DashboardStats stats={stats} userRole={user.role} />
      <QuickActions userRole={user.role} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentReservations reservations={recentReservations || []} />
        <RecentMessages messages={recentMessages || []} />
      </div>
    </div>
  )
}
