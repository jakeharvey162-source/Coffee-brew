import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const formData = await request.formData()

  const updates: Record<string, unknown> = {}
  const fields = ['title', 'content', 'media_url', 'cta_label', 'cta_url', 'ad_type', 'position', 'background_color', 'text_color', 'start_at', 'end_at']

  fields.forEach(field => {
    const val = formData.get(field)
    if (val !== null) updates[field] = val || null
  })

  const isActive = formData.get('is_active')
  const isPaused = formData.get('is_paused')
  if (isActive !== null) updates.is_active = isActive === 'on' || isActive === 'true'
  if (isPaused !== null) updates.is_paused = isPaused === 'on' || isPaused === 'true'

  const { data, error } = await supabase.from('advertisements').update(updates).eq('id', id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ad: data })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { error } = await supabase.from('advertisements').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
