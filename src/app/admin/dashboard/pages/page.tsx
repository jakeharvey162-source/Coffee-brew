import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import PagesAdminClient from '@/components/admin/PagesAdminClient'

export default async function PagesAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: pages } = await supabase.from('custom_pages').select('*').order('created_at', { ascending: false })
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Custom Pages</h1><p className="text-gray-400 mt-1">Create and manage custom website pages.</p></div>
      <PagesAdminClient pages={pages || []} />
    </div>
  )
}
