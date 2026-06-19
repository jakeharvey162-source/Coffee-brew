import { createClient } from '@/lib/supabase/server'
import CareersPageClient from '@/components/public/CareersPageClient'

export default async function CareersPage() {
  const supabase = await createClient()
  const { data: jobs } = await supabase.from('job_listings').select('*').eq('is_active', true).order('created_at', { ascending: false })
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return <CareersPageClient jobs={jobs || []} settings={s} />
}
