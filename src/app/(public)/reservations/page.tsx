import { createClient } from '@/lib/supabase/server'
import ReservationsClient from '@/components/public/ReservationsClient'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return {
    title: `Reserve a Table | ${s.site_name || 'Coffee Brew'}`,
    description: `Book your table at ${s.site_name || 'Coffee Brew'}. Reserve your perfect coffee experience.`,
  }
}

export default async function ReservationsPage() {
  const supabase = await createClient()
  const { data: locations } = await supabase.from('locations').select('id, name, city').eq('is_active', true)
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })

  return <ReservationsClient locations={locations || []} settings={s} />
}
