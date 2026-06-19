import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import LandingPagesAdminClient from '@/components/admin/LandingPagesAdminClient'

export default async function LandingPagesAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: pages } = await supabase.from('landing_pages').select('*').order('created_at', { ascending: false })
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Landing Pages</h1>
        <p className="text-gray-400 mt-1">Create high-converting landing pages for campaigns and promotions.</p>
      </div>
      <LandingPagesAdminClient pages={pages || []} />
    </div>
  )
}
