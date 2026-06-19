import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import MediaAdminClient from '@/components/admin/MediaAdminClient'

export default async function MediaAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Media Library</h1>
        <p className="text-gray-400 mt-1">Upload and manage images and files for your site.</p>
      </div>
      <MediaAdminClient />
    </div>
  )
}
