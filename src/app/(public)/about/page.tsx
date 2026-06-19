import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import AboutPageClient from '@/components/public/AboutPageClient'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return {
    title: `About | ${s.site_name || 'Coffee Brew'}`,
    description: s.about_description || `Learn about ${s.site_name || 'Coffee Brew'} — our story, values, and passion for coffee.`,
  }
}

export default async function AboutPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  const { data: team } = await supabase.from('team_members').select('*').eq('is_active', true).order('sort_order')
  return <AboutPageClient settings={s} team={team || []} />
}
