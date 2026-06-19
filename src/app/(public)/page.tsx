import { createClient } from '@/lib/supabase/server'
import HeroSlider from '@/components/public/HeroSlider'
import FeaturedMenu from '@/components/public/FeaturedMenu'
import AboutSection from '@/components/public/AboutSection'
import TestimonialsSection from '@/components/public/TestimonialsSection'
import GalleryPreview from '@/components/public/GalleryPreview'
import LocationsSection from '@/components/public/LocationsSection'
import BlogPreview from '@/components/public/BlogPreview'
import ReservationCTA from '@/components/public/ReservationCTA'
import StatsSection from '@/components/public/StatsSection'

export default async function HomePage() {
  const supabase = await createClient()

  const [
    { data: slides },
    { data: featuredItems },
    { data: testimonials },
    { data: galleryItems },
    { data: locations },
    { data: blogPosts },
    { data: settings },
  ] = await Promise.all([
    supabase.from('hero_slides').select('*').eq('is_active', true).order('sort_order').limit(10),
    supabase.from('menu_items').select('*, menu_categories(name)').eq('is_featured', true).eq('is_available', true).limit(8),
    supabase.from('reviews').select('*').eq('is_featured', true).eq('is_approved', true).limit(6),
    supabase.from('gallery_items').select('*').eq('is_featured', true).eq('is_active', true).limit(8),
    supabase.from('locations').select('*').eq('is_active', true).order('sort_order').limit(3),
    supabase.from('blog_posts').select('*, blog_categories(name)').eq('status', 'published').eq('is_featured', true).order('created_at', { ascending: false }).limit(3),
    supabase.from('site_settings').select('key, value'),
  ])

  const settingsMap: Record<string, string> = {}
  settings?.forEach(s => {
    settingsMap[s.key] = typeof s.value === 'string' ? s.value.replace(/^"|"$/g, '') : JSON.stringify(s.value)
  })

  // Default slides if none exist
  const defaultSlides = slides && slides.length > 0 ? slides : [
    {
      id: '1',
      title: 'Crafted with Passion',
      subtitle: 'Premium Coffee Experience',
      description: 'Every cup tells a story. Discover our carefully sourced, expertly roasted coffee.',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80',
      overlay_color: 'rgba(0,0,0,0.5)',
      cta_primary_label: 'Explore Menu',
      cta_primary_url: '/menu',
      cta_secondary_label: 'Reserve a Table',
      cta_secondary_url: '/reservations',
      text_align: 'center',
      animation: 'fade',
      autoplay: true,
      loop: true,
    },
    {
      id: '2',
      title: 'The Art of Espresso',
      subtitle: 'Single Origin. Perfect Extraction.',
      description: 'From farm to cup, we trace every bean to its source.',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&q=80',
      overlay_color: 'rgba(26,10,0,0.6)',
      cta_primary_label: 'Our Story',
      cta_primary_url: '/story',
      cta_secondary_label: 'View Menu',
      cta_secondary_url: '/menu',
      text_align: 'left',
      animation: 'fade',
    },
    {
      id: '3',
      title: 'A Space to Connect',
      subtitle: 'Warm. Welcoming. Unforgettable.',
      description: 'More than coffee — a community gathering place.',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80',
      overlay_color: 'rgba(0,0,0,0.45)',
      cta_primary_label: 'Find Us',
      cta_primary_url: '/locations',
      cta_secondary_label: 'Book a Table',
      cta_secondary_url: '/reservations',
      text_align: 'center',
      animation: 'fade',
    },
  ]

  return (
    <div className="overflow-hidden">
      <HeroSlider slides={defaultSlides as Parameters<typeof HeroSlider>[0]['slides']} />
      <StatsSection settings={settingsMap} />
      <FeaturedMenu items={featuredItems || []} />
      <AboutSection settings={settingsMap} />
      {testimonials && testimonials.length > 0 && (
        <TestimonialsSection testimonials={testimonials} />
      )}
      <GalleryPreview items={galleryItems || []} />
      {locations && locations.length > 0 && (
        <LocationsSection locations={locations} settings={settingsMap} />
      )}
      {blogPosts && blogPosts.length > 0 && (
        <BlogPreview posts={blogPosts} />
      )}
      <ReservationCTA settings={settingsMap} />
    </div>
  )
}
