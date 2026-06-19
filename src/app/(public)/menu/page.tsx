import { createClient } from '@/lib/supabase/server'
import MenuPageClient from '@/components/public/MenuPageClient'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return {
    title: `Menu | ${s.site_name || 'Coffee Brew'}`,
    description: `Explore our full menu of specialty coffees, teas, pastries, and more at ${s.site_name || 'Coffee Brew'}.`,
  }
}

export default async function MenuPage() {
  const supabase = await createClient()

  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase.from('menu_categories').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('menu_items').select('*, menu_categories(name, slug)').eq('is_available', true).order('sort_order'),
  ])

  return <MenuPageClient categories={categories || []} items={items || []} />
}
