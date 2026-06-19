import { createClient } from '@/lib/supabase/server'
import ContactPageClient from '@/components/public/ContactPageClient'

export default async function ContactPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  const { data: locations } = await supabase.from('locations').select('*').eq('is_active', true)
  return <ContactPageClient settings={s} locations={locations || []} />
}
