import { createClient } from '@/lib/supabase/server'
import EventsPageClient from '@/components/public/EventsPageClient'

export default async function EventsPage() {
  const supabase = await createClient()
  const { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('is_active', true)
    .gte('event_date', new Date().toISOString().split('T')[0])
    .order('event_date', { ascending: true })
  return <EventsPageClient events={events || []} />
}
