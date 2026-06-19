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
  const { data, error } = await supabase.from('custom_pages').insert({
    title,
    slug,
    content: formData.get('content') as string || null,
    status: formData.get('status') as string || 'draft',
    author_id: user.id,
  }).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ page: data })
}
