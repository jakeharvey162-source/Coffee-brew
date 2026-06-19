import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://coffeebrew.co.za'

  const staticPages = [
    '', '/about', '/story', '/menu', '/reservations', '/gallery',
    '/blog', '/events', '/locations', '/faq', '/reviews', '/careers',
    '/contact', '/privacy', '/terms',
  ].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  try {
    const supabase = await createClient()
    const [{ data: posts }, { data: menuItems }] = await Promise.all([
      supabase.from('blog_posts').select('slug, updated_at').eq('status', 'published'),
      supabase.from('menu_items').select('slug, updated_at').eq('is_available', true),
    ])

    const blogPages = (posts || []).map(post => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    const menuPages = (menuItems || []).filter(item => item.slug).map(item => ({
      url: `${baseUrl}/menu/${item.slug}`,
      lastModified: new Date(item.updated_at || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }))

    return [...staticPages, ...blogPages, ...menuPages]
  } catch {
    return staticPages
  }
}
