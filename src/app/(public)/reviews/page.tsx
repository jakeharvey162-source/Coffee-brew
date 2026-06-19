import { createClient } from '@/lib/supabase/server'
import TestimonialsSection from '@/components/public/TestimonialsSection'

export default async function ReviewsPage() {
  const supabase = await createClient()
  const { data: reviews } = await supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false })
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Testimonials</p>
        <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Guest Reviews</h1>
      </div>
      <TestimonialsSection testimonials={reviews || []} />
    </div>
  )
}
