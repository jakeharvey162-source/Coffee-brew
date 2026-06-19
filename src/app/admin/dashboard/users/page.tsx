import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import AdminUsersClient from '@/components/admin/AdminUsersClient'

export default async function AdminUsersPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  if (user.role !== 'super_admin') redirect('/admin/dashboard')

  const supabase = await createClient()
  const { data: adminUsers } = await supabase
    .from('admin_users')
    .select('id, email, full_name, role, is_active, is_suspended, whatsapp_number, last_login_at, created_at')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Users</h1>
        <p className="text-gray-400 mt-1">Manage admin accounts and permissions.</p>
      </div>
      <AdminUsersClient users={adminUsers || []} currentUserId={user.id} />
    </div>
  )
}
