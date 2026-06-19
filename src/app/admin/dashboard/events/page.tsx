import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function EventsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: events } = await supabase.from('events').select('*').order('event_date', { ascending: false })
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Events</h1><p className="text-gray-400 mt-1">Manage upcoming events and special occasions.</p></div>
      <SimpleAdminTable
        title="Events"
        items={events || []}
        columns={[
          { key: 'title', label: 'Title' },
          { key: 'event_date', label: 'Date' },
          { key: 'location_name', label: 'Location' },
          { key: 'price', label: 'Price', format: (v) => v === 0 ? 'Free' : v ? `R${v}` : '—' },
          { key: 'is_active', label: 'Active', format: (v) => v ? 'Yes' : 'No' },
        ]}
        apiPath="/api/admin/events"
        fields={[
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'event_date', label: 'Date', type: 'date', required: true },
          { name: 'event_time', label: 'Time', type: 'time' },
          { name: 'location_name', label: 'Location Name', type: 'text' },
          { name: 'capacity', label: 'Capacity', type: 'number' },
          { name: 'price', label: 'Price (0 = Free)', type: 'number' },
          { name: 'image_url', label: 'Image URL', type: 'url' },
          { name: 'registration_url', label: 'Registration URL', type: 'url' },
        ]}
      />
    </div>
  )
}
