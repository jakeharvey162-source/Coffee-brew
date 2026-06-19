import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import AdsClient from '@/components/admin/AdsClient'

export default async function AdsPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  if (!['super_admin', 'admin'].includes(user.role)) redirect('/admin/dashboard')

  const supabase = await createClient()
  const { data: ads } = await supabase
    .from('advertisements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Advertisements</h1>
        <p className="text-gray-400 mt-1">Manage banners, popups, and promotional content.</p>
      </div>
      <AdsClient ads={ads || []} />
    </div>
  )
}
