import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import AIChatWidget from '@/components/public/AIChatWidget'
import AdsManager from '@/components/public/AdsManager'
import { createClient } from '@/lib/supabase/server'

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data: settings } = await supabase
    .from('site_settings')
    .select('key, value')

  const settingsMap: Record<string, string> = {}
  settings?.forEach(s => {
    const raw = s.value
    settingsMap[s.key] = typeof raw === 'string'
      ? raw.replace(/^"|"$/g, '')
      : JSON.stringify(raw)
  })

  const { data: navItems } = await supabase
    .from('navigation_items')
    .select('*')
    .eq('nav_location', 'header')
    .eq('is_active', true)
    .order('sort_order')

  const { data: footerItems } = await supabase
    .from('navigation_items')
    .select('*')
    .eq('nav_location', 'footer')
    .eq('is_active', true)
    .order('sort_order')

  const { data: activeAds } = await supabase
    .from('advertisements')
    .select('*')
    .eq('is_active', true)
    .eq('is_paused', false)
    .or(`start_at.is.null,start_at.lte.${new Date().toISOString()}`)
    .or(`end_at.is.null,end_at.gte.${new Date().toISOString()}`)

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0d0700]">
      <Navbar settings={settingsMap} navItems={navItems || []} />
      <main className="flex-1">
        {children}
      </main>
      <Footer settings={settingsMap} footerItems={footerItems || []} />
      {settingsMap.ai_enabled === 'true' && <AIChatWidget />}
      <AdsManager ads={activeAds || []} />
    </div>
  )
}
