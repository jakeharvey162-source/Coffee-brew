import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import BlogAdminClient from '@/components/admin/BlogAdminClient'

export default async function BlogAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()
  const [{ data: posts }, { data: categories }] = await Promise.all([
    supabase.from('blog_posts').select('*, blog_categories(name)').order('created_at', { ascending: false }),
    supabase.from('blog_categories').select('*').eq('is_active', true),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
        <p className="text-gray-400 mt-1">Create and manage your blog content.</p>
      </div>
      <BlogAdminClient posts={posts || []} categories={categories || []} userRole={user.role} />
    </div>
  )
}
