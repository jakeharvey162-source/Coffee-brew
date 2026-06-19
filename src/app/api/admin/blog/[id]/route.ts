import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getAdminSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const supabase = await createClient()
  const formData = await request.formData()
  const title = formData.get('title') as string

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() }
  if (title) { updates.title = title; updates.slug = (formData.get('slug') as string) || generateSlug(title) }
  const fields = ['excerpt', 'content', 'featured_image', 'status']
  fields.forEach(f => { const v = formData.get(f); if (v !== null) updates[f] = v || null })
  const catId = formData.get('category_id')
  if (catId !== null) updates.category_id = catId || null

  const { data, error } = await supabase.from('blog_posts').update(updates).eq('id', id).select('*, blog_categories(name)').single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ post: data })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getAdminSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const supabase = await createClient()
  const { error } = await supabase.from('blog_posts').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
