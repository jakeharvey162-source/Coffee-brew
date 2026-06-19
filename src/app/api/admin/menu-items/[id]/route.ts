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
  const name = formData.get('name')
  const categoryId = formData.get('category_id')
  const description = formData.get('description')
  const price = formData.get('price')
  const imageUrl = formData.get('image_url')
  const isFeatured = formData.get('is_featured')
  const isSeasonal = formData.get('is_seasonal')
  const isAvailable = formData.get('is_available')

  if (name) updates.name = name
  if (categoryId !== null) updates.category_id = categoryId || null
  if (description !== null) updates.description = description || null
  if (price !== null) updates.price = price ? parseFloat(price as string) : null
  if (imageUrl !== null) updates.image_url = imageUrl || null
  if (isFeatured !== null) updates.is_featured = isFeatured === 'on'
  if (isSeasonal !== null) updates.is_seasonal = isSeasonal === 'on'
  if (isAvailable !== null) updates.is_available = isAvailable === 'on'

  const { data, error } = await supabase
    .from('menu_items')
    .update(updates)
    .eq('id', id)
    .select('*, menu_categories(name)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ item: data })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { error } = await supabase.from('menu_items').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
