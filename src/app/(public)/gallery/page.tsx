import { createClient } from '@/lib/supabase/server'
import GalleryPageClient from '@/components/public/GalleryPageClient'

export default async function GalleryPage() {
  const supabase = await createClient()
  const [{ data: items }, { data: categories }] = await Promise.all([
    supabase.from('gallery_items').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('gallery_categories').select('*').eq('is_active', true).order('sort_order'),
  ])
  return <GalleryPageClient items={items || []} categories={categories || []} />
}
