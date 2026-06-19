import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function FAQsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: faqs } = await supabase.from('faqs').select('*').order('sort_order')
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">FAQs</h1><p className="text-gray-400 mt-1">Manage frequently asked questions.</p></div>
      <SimpleAdminTable
        title="FAQs"
        items={faqs || []}
        columns={[
          { key: 'question', label: 'Question' },
          { key: 'category', label: 'Category' },
          { key: 'is_active', label: 'Active', format: (v) => v ? 'Yes' : 'No' },
          { key: 'sort_order', label: 'Order' },
        ]}
        apiPath="/api/admin/faqs"
        fields={[
          { name: 'question', label: 'Question', type: 'text', required: true },
          { name: 'answer', label: 'Answer', type: 'textarea', required: true },
          { name: 'category', label: 'Category', type: 'text', placeholder: 'General, Orders, etc.' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
        ]}
      />
    </div>
  )
}
