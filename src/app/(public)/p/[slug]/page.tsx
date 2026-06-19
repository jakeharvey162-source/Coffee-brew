import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function CustomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: page } = await supabase
    .from('custom_pages')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (!page) notFound()

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">{page.title}</h1>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-serif prose-headings:text-[#1a0a00] dark:prose-headings:text-white prose-a:text-[#c8a96e]"
          dangerouslySetInnerHTML={{ __html: page.content || '' }}
        />
      </div>
    </div>
  )
}
