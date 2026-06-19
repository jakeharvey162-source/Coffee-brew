import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SEOAdminClient from '@/components/admin/SEOAdminClient'

export default async function SEOAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">SEO Settings</h1>
        <p className="text-gray-400 mt-1">Manage meta tags, Open Graph, and search engine settings.</p>
      </div>
      <SEOAdminClient settings={s} />
    </div>
  )
}
