// Server component that fetches FAQs
import { createClient } from '@/lib/supabase/server'
import FAQPageClient from '@/components/public/FAQPageClient'

export default async function FAQPage() {
  const supabase = await createClient()
  const { data: faqs } = await supabase.from('faqs').select('*').eq('is_active', true).order('sort_order')
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return <FAQPageClient faqs={faqs || []} settings={s} />
}
