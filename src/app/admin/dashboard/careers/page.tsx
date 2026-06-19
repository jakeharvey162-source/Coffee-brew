import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function CareersAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: jobs } = await supabase.from('job_listings').select('*').order('created_at', { ascending: false })
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Careers</h1><p className="text-gray-400 mt-1">Manage job listings and career opportunities.</p></div>
      <SimpleAdminTable
        title="Jobs"
        items={jobs || []}
        columns={[
          { key: 'title', label: 'Position' },
          { key: 'department', label: 'Department' },
          { key: 'location', label: 'Location' },
          { key: 'type', label: 'Type' },
          { key: 'is_active', label: 'Active', format: (v) => v ? 'Yes' : 'No' },
        ]}
        apiPath="/api/admin/careers"
        fields={[
          { name: 'title', label: 'Job Title', type: 'text', required: true },
          { name: 'department', label: 'Department', type: 'text' },
          { name: 'location', label: 'Location', type: 'text' },
          { name: 'type', label: 'Type', type: 'select', options: [
            { value: 'Full-time', label: 'Full-time' },
            { value: 'Part-time', label: 'Part-time' },
            { value: 'Contract', label: 'Contract' },
            { value: 'Internship', label: 'Internship' },
          ]},
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'requirements', label: 'Requirements', type: 'textarea' },
          { name: 'apply_email', label: 'Apply Email', type: 'email' },
          { name: 'apply_url', label: 'Apply URL', type: 'url' },
        ]}
      />
    </div>
  )
}
