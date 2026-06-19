import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

export async function POST(request: NextRequest) {
  const user = await getAdminSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = await createClient()
  const formData = await request.formData()

  const { data, error } = await supabase.from('gallery_items').insert({
    media_url: formData.get('media_url') as string,
    title: formData.get('title') as string || null,
    media_type: formData.get('media_type') as string || 'image',
    is_active: true,
    sort_order: 0,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ item: data })
}
