import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data } = await supabase.from('advertisements').select('*').order('created_at', { ascending: false })
  return NextResponse.json({ ads: data })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const formData = await request.formData()

  const { data, error } = await supabase
    .from('advertisements')
    .insert({
      title: formData.get('title') as string,
      content: formData.get('content') as string || null,
      media_url: formData.get('media_url') as string || null,
      cta_label: formData.get('cta_label') as string || null,
      cta_url: formData.get('cta_url') as string || null,
      ad_type: formData.get('ad_type') as string || 'banner',
      position: formData.get('position') as string || 'top',
      background_color: formData.get('background_color') as string || null,
      text_color: formData.get('text_color') as string || null,
      start_at: formData.get('start_at') as string || null,
      end_at: formData.get('end_at') as string || null,
      is_active: formData.get('is_active') === 'on',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ad: data })
}
