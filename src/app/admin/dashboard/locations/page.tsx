import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function LocationsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: locations } = await supabase.from('locations').select('*').order('sort_order')
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Locations</h1><p className="text-gray-400 mt-1">Manage your café locations and branches.</p></div>
      <SimpleAdminTable
        title="Locations"
        items={locations || []}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'address', label: 'Address' },
          { key: 'city', label: 'City' },
          { key: 'phone', label: 'Phone' },
          { key: 'is_active', label: 'Active', format: (v) => v ? 'Yes' : 'No' },
        ]}
        apiPath="/api/admin/locations"
        fields={[
          { name: 'name', label: 'Location Name', type: 'text', required: true },
          { name: 'address', label: 'Street Address', type: 'text', required: true },
          { name: 'city', label: 'City', type: 'text', required: true },
          { name: 'province', label: 'Province', type: 'text' },
          { name: 'phone', label: 'Phone', type: 'text' },
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'hours_summary', label: 'Opening Hours', type: 'text', placeholder: 'Mon-Fri 7am-7pm, Sat-Sun 8am-5pm' },
          { name: 'google_maps_url', label: 'Google Maps URL', type: 'url' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
        ]}
      />
    </div>
  )
}
