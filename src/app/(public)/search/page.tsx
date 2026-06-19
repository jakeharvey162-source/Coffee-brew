import { createClient } from '@/lib/supabase/server'
import SearchPageClient from '@/components/public/SearchPageClient'

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const query = q || ''

  const supabase = await createClient()

  let menuItems: unknown[] = []
  let blogPosts: unknown[] = []

  if (query.trim()) {
    const [{ data: menu }, { data: blog }] = await Promise.all([
      supabase.from('menu_items').select('id, name, description, price, image_url').ilike('name', `%${query}%`).limit(10),
      supabase.from('blog_posts').select('id, title, slug, excerpt, featured_image').ilike('title', `%${query}%`).eq('status', 'published').limit(10),
    ])
    menuItems = menu || []
    blogPosts = blog || []
  }

  return <SearchPageClient query={query} menuItems={menuItems as never[]} blogPosts={blogPosts as never[]} />
}
