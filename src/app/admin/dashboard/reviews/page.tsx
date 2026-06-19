import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function ReviewsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: reviews } = await supabase.from('reviews').select('*').order('created_at', { ascending: false })
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Reviews</h1><p className="text-gray-400 mt-1">Manage customer reviews and testimonials.</p></div>
      <SimpleAdminTable
        title="Reviews"
        items={reviews || []}
        columns={[
          { key: 'author_name', label: 'Author' },
          { key: 'rating', label: 'Rating', format: (v) => `${v}/5 ⭐` },
          { key: 'content', label: 'Review' },
          { key: 'is_approved', label: 'Approved', format: (v) => v ? '✅' : '❌' },
          { key: 'is_featured', label: 'Featured', format: (v) => v ? '⭐' : '—' },
        ]}
        apiPath="/api/admin/reviews"
        fields={[
          { name: 'author_name', label: 'Author Name', type: 'text', required: true },
          { name: 'author_email', label: 'Author Email', type: 'email' },
          { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
          { name: 'content', label: 'Review Content', type: 'textarea', required: true },
          { name: 'source', label: 'Source', type: 'text', placeholder: 'Google, TripAdvisor, etc.' },
        ]}
      />
    </div>
  )
}
