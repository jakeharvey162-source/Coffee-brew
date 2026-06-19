import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

export function createCRUDRoutes(tableName: string, fields: string[]) {
  async function POST(request: NextRequest) {
    const user = await getAdminSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const supabase = await createClient()
    const formData = await request.formData()
    const insert: Record<string, unknown> = {}
    fields.forEach(f => {
      const v = formData.get(f)
      if (v !== null && v !== '') {
        if (f.startsWith('is_') || f.startsWith('has_')) insert[f] = v === 'true' || v === 'on'
        else if (['price', 'sort_order', 'capacity', 'guests', 'calories'].includes(f)) insert[f] = v ? parseFloat(v as string) : null
        else insert[f] = v || null
      }
    })
    const { data, error } = await supabase.from(tableName).insert(insert).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ item: data })
  }

  async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const user = await getAdminSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { id } = await params
    const supabase = await createClient()
    const formData = await request.formData()
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() }
    fields.forEach(f => {
      const v = formData.get(f)
      if (v !== null) {
        if (f.startsWith('is_') || f.startsWith('has_')) updates[f] = v === 'true' || v === 'on'
        else if (['price', 'sort_order', 'capacity', 'guests', 'calories'].includes(f)) updates[f] = v ? parseFloat(v as string) : null
        else updates[f] = v || null
      }
    })
    const { data, error } = await supabase.from(tableName).update(updates).eq('id', id).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ item: data })
  }

  async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const user = await getAdminSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { id } = await params
    const supabase = await createClient()
    const { error } = await supabase.from(tableName).delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ success: true })
  }

  return { POST, PATCH, DELETE }
}
