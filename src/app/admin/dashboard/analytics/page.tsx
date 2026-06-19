import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import AnalyticsClient from '@/components/admin/AnalyticsClient'

export default async function AnalyticsPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()

  const [
    { data: pageViews },
    { data: reservations },
    { data: messages },
    { data: aiChats },
    { data: adStats },
  ] = await Promise.all([
    supabase.from('page_views').select('page_path, created_at').gte('created_at', thirtyDaysAgo).order('created_at'),
    supabase.from('reservations').select('status, created_at').gte('created_at', thirtyDaysAgo),
    supabase.from('contact_messages').select('status, created_at').gte('created_at', thirtyDaysAgo),
    supabase.from('ai_chat_logs').select('created_at').gte('created_at', thirtyDaysAgo),
    supabase.from('advertisements').select('title, impressions, clicks, is_active'),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-gray-400 mt-1">Track your website performance and customer engagement.</p>
      </div>
      <AnalyticsClient
        pageViews={pageViews || []}
        reservations={reservations || []}
        messages={messages || []}
        aiChats={aiChats || []}
        adStats={adStats || []}
      />
    </div>
  )
}
