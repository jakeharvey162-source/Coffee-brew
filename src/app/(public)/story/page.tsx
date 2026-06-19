import { createClient } from '@/lib/supabase/server'

export default async function StoryPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  const siteName = s.site_name || 'Coffee Brew'
  const storyContent = s.story_content || `<p>Every great coffee shop begins with a single cup — a moment of clarity, warmth, and connection. ${siteName} was born from exactly that kind of moment.</p><p>Our founders, passionate coffee enthusiasts and South African locals, set out to create a space where exceptional coffee meets genuine hospitality. Drawing inspiration from the world's finest coffee cultures while staying rooted in the vibrant spirit of South Africa, we crafted an experience unlike any other.</p><p>From our carefully sourced single-origin beans to our hand-crafted brewing methods, every detail reflects our obsession with quality. We believe that coffee is not just a beverage — it's a ritual, a conversation starter, a daily luxury that everyone deserves.</p><p>Today, ${siteName} stands as a testament to that original vision: a place where every cup tells a story, every visit feels like coming home, and every moment is worth savoring.</p>`

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={s.story_hero_image || 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80'}
          alt="Our Story"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a0a00]/65" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Our Journey</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-serif">Our Story</h1>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          className="prose prose-xl dark:prose-invert max-w-none prose-p:text-[#6b5c52] dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-[#1a0a00] dark:prose-headings:text-white"
          dangerouslySetInnerHTML={{ __html: storyContent }}
        />
      </div>
    </div>
  )
}
