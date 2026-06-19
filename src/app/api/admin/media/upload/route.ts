import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

export async function POST(request: NextRequest) {
  const user = await getAdminSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const maxSize = 50 * 1024 * 1024 // 50MB
    if (file.size > maxSize) return NextResponse.json({ error: 'File too large (max 50MB)' }, { status: 400 })

    const supabase = await createClient()
    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const path = `media/${fileName}`

    const bytes = await file.arrayBuffer()
    const { data, error } = await supabase.storage
      .from('coffeebrew-media')
      .upload(path, bytes, {
        contentType: file.type,
        upsert: false,
      })

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const { data: { publicUrl } } = supabase.storage
      .from('coffeebrew-media')
      .getPublicUrl(path)

    return NextResponse.json({ url: publicUrl, path: data.path })
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
