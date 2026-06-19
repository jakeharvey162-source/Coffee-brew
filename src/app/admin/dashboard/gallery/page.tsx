import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import GalleryAdminClient from '@/components/admin/GalleryAdminClient'

export default async function GalleryAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()
  const { data: items } = await supabase.from('gallery_items').select('*').order('sort_order')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Gallery</h1>
        <p className="text-gray-400 mt-1">Manage your gallery photos and videos.</p>
      </div>
      <GalleryAdminClient items={items || []} />
    </div>
  )
}
