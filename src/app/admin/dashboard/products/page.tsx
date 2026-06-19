import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import SimpleAdminTable from '@/components/admin/SimpleAdminTable'

export default async function ProductsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')
  const supabase = await createClient()
  const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Products</h1><p className="text-gray-400 mt-1">Manage your merchandise and retail products.</p></div>
      <SimpleAdminTable
        title="Products"
        items={products || []}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'category', label: 'Category' },
          { key: 'price', label: 'Price', format: (v) => v ? `R${Number(v).toFixed(2)}` : '—' },
          { key: 'stock', label: 'Stock' },
          { key: 'is_active', label: 'Active', format: (v) => v ? 'Yes' : 'No' },
        ]}
        apiPath="/api/admin/products"
        fields={[
          { name: 'name', label: 'Product Name', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'price', label: 'Price (R)', type: 'number', required: true },
          { name: 'compare_price', label: 'Compare Price (R)', type: 'number' },
          { name: 'category', label: 'Category', type: 'text' },
          { name: 'sku', label: 'SKU', type: 'text' },
          { name: 'stock', label: 'Stock Quantity', type: 'number' },
          { name: 'image_url', label: 'Image URL', type: 'url' },
        ]}
      />
    </div>
  )
}
