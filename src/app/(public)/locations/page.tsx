import { createClient } from '@/lib/supabase/server'
import LocationsSection from '@/components/public/LocationsSection'

export default async function LocationsPage() {
  const supabase = await createClient()
  const { data: locations } = await supabase.from('locations').select('*').eq('is_active', true).order('sort_order')
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Find Us</p>
        <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Our Locations</h1>
      </div>
      <LocationsSection locations={locations || []} settings={s} />
    </div>
  )
}
