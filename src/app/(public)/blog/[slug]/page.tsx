import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { format } from 'date-fns'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: post } = await supabase.from('blog_posts').select('title, excerpt, featured_image').eq('slug', slug).single()
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: { images: post.featured_image ? [post.featured_image] : [] },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('blog_posts')
    .select('*, blog_categories(name, slug)')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (!post) notFound()

  const { data: related } = await supabase
    .from('blog_posts')
    .select('id, title, slug, featured_image, created_at')
    .eq('status', 'published')
    .neq('id', post.id)
    .limit(3)

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      {/* Hero */}
      {post.featured_image && (
        <div className="h-[50vh] overflow-hidden relative">
          <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1a0a00]/50" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {post.blog_categories?.name && (
          <span className="text-[#c8a96e] text-sm font-medium tracking-wider uppercase">{post.blog_categories.name}</span>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif mt-3 mb-4 leading-tight">{post.title}</h1>
        <p className="text-gray-400 text-sm mb-10">{format(new Date(post.created_at), 'MMMM d, yyyy')}</p>

        <div
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-serif prose-headings:text-[#1a0a00] dark:prose-headings:text-white prose-a:text-[#c8a96e]"
          dangerouslySetInnerHTML={{ __html: post.content || post.excerpt || '' }}
        />

        {related && related.length > 0 && (
          <div className="mt-20 pt-10 border-t border-[#e8ddd5] dark:border-gray-800">
            <h3 className="text-xl font-bold text-[#1a0a00] dark:text-white mb-6">More Stories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(r => (
                <a key={r.id} href={`/blog/${r.slug}`} className="group">
                  <div className="h-32 rounded-xl overflow-hidden bg-[#f5ede6] dark:bg-gray-800 mb-3">
                    {r.featured_image && <img src={r.featured_image} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />}
                  </div>
                  <p className="text-[#1a0a00] dark:text-white text-sm font-medium group-hover:text-[#c8a96e] transition-colors line-clamp-2">{r.title}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
