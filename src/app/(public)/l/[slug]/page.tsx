import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: page } = await supabase
    .from('landing_pages')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (!page) notFound()

  return (
    <div className="min-h-screen bg-[#1a0a00] flex flex-col">
      {/* Hero */}
      <div className="relative flex-1 flex items-center justify-center text-center px-4 py-24">
        {page.hero_image && (
          <>
            <img src={page.hero_image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#1a0a00]/70" />
          </>
        )}
        <div className="relative z-10 max-w-3xl mx-auto">
          {page.headline && (
            <h1 className="text-5xl md:text-7xl font-bold text-white font-serif mb-6 leading-tight">{page.headline}</h1>
          )}
          {page.subheadline && (
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">{page.subheadline}</p>
          )}
          {page.cta_text && page.cta_url && (
            <a
              href={page.cta_url}
              className="inline-flex items-center px-10 py-4 bg-[#c8a96e] text-[#0d0700] rounded-xl font-bold text-lg hover:bg-[#b8995e] transition-colors shadow-lg"
            >
              {page.cta_text}
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      {page.content && (
        <div className="max-w-3xl mx-auto px-4 py-16 w-full">
          <div
            className="prose prose-lg prose-invert max-w-none prose-headings:font-serif prose-a:text-[#c8a96e]"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      )}
    </div>
  )
}
