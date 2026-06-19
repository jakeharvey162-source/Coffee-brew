import { createClient } from '@/lib/supabase/server'
import BlogListClient from '@/components/public/BlogListClient'

export default async function BlogPage() {
  const supabase = await createClient()
  const [{ data: posts }, { data: categories }] = await Promise.all([
    supabase.from('blog_posts').select('*, blog_categories(name, slug)').eq('status', 'published').order('created_at', { ascending: false }),
    supabase.from('blog_categories').select('*').eq('is_active', true),
  ])
  return <BlogListClient posts={posts || []} categories={categories || []} />
}
