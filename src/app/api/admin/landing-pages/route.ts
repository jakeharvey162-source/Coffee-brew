import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export async function POST(request: NextRequest) {
  const user = await getAdminSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const supabase = await createClient()
  const formData = await request.formData()
  const title = formData.get('title') as string
  const slug = (formData.get('slug') as string) || generateSlug(title)
  const { data, error } = await supabase.from('landing_pages').insert({
    title, slug,
    headline: formData.get('headline') as string || null,
    subheadline: formData.get('subheadline') as string || null,
    cta_text: formData.get('cta_text') as string || null,
    cta_url: formData.get('cta_url') as string || null,
    hero_image: formData.get('hero_image') as string || null,
    status: formData.get('status') as string || 'draft',
    author_id: user.id,
  }).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ page: data })
}
