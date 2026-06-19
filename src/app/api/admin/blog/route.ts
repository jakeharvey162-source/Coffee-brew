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

  const { data, error } = await supabase.from('blog_posts').insert({
    title,
    slug,
    excerpt: formData.get('excerpt') as string || null,
    content: formData.get('content') as string || null,
    featured_image: formData.get('featured_image') as string || null,
    category_id: formData.get('category_id') as string || null,
    status: formData.get('status') as string || 'draft',
    author_id: user.id,
  }).select('*, blog_categories(name)').single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ post: data })
}
