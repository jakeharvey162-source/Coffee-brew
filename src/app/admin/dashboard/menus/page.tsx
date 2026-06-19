import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import MenusClient from '@/components/admin/MenusClient'

export default async function MenusPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase.from('menu_categories').select('*').order('sort_order'),
    supabase.from('menu_items').select('*, menu_categories(name)').order('sort_order'),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Menu Management</h1>
        <p className="text-gray-400 mt-1">Manage your coffee shop menu items and categories.</p>
      </div>
      <MenusClient categories={categories || []} items={items || []} />
    </div>
  )
}
