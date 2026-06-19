import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SettingsClient from '@/components/admin/SettingsClient'

export default async function SettingsPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  if (user.role !== 'super_admin') redirect('/admin/dashboard')

  const supabase = await createClient()
  const { data: settings } = await supabase
    .from('site_settings')
    .select('*')
    .order('category')

  const { data: themes } = await supabase
    .from('themes')
    .select('*')
    .order('created_at')

  const settingsMap: Record<string, string> = {}
  settings?.forEach(s => {
    settingsMap[s.key] = typeof s.value === 'string' ? s.value.replace(/^"|"$/g, '') : JSON.stringify(s.value)
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Site Settings</h1>
        <p className="text-gray-400 mt-1">Configure your coffee shop branding, contact info, and integrations.</p>
      </div>
      <SettingsClient settings={settingsMap} themes={themes || []} />
    </div>
  )
}
