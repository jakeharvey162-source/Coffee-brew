import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { ADMIN_COOKIE_NAME } from '@/lib/auth/admin-auth'

async function getSessionUser(supabase: Awaited<ReturnType<typeof createClient>>) {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value
  if (!token) return null
  const { data: session } = await supabase
    .from('admin_sessions')
    .select('*, admin_users(*)')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()
  return session?.admin_users || null
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now()
}

export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('menu_items')
    .select('*, menu_categories(name)')
    .order('sort_order')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ items: data })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const user = await getSessionUser(supabase)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await request.formData()
  const name = formData.get('name') as string
  const categoryId = formData.get('category_id') as string
  const description = formData.get('description') as string
  const price = formData.get('price') as string
  const imageUrl = formData.get('image_url') as string
  const isFeatured = formData.get('is_featured') === 'on'
  const isSeasonal = formData.get('is_seasonal') === 'on'
  const isAvailable = formData.get('is_available') !== null

  const { data, error } = await supabase
    .from('menu_items')
    .insert({
      name,
      slug: slugify(name),
      category_id: categoryId || null,
      description: description || null,
      price: price ? parseFloat(price) : null,
      image_url: imageUrl || null,
      is_featured: isFeatured,
      is_seasonal: isSeasonal,
      is_available: isAvailable,
    })
    .select('*, menu_categories(name)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ item: data })
}
