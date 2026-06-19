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

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const currentUser = await getSessionUser(supabase)

    if (!currentUser || (currentUser as { role: string }).role !== 'super_admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const formData = await request.formData()
    const updates: Record<string, unknown> = {}

    const isActive = formData.get('is_active')
    const isSuspended = formData.get('is_suspended')
    const role = formData.get('role')
    const fullName = formData.get('full_name')

    if (isActive !== null) updates.is_active = isActive === 'true'
    if (isSuspended !== null) updates.is_suspended = isSuspended === 'true'
    if (role) updates.role = role
    if (fullName) updates.full_name = fullName

    const { error } = await supabase.from('admin_users').update(updates).eq('id', id)
    if (error) return NextResponse.json({ error: 'Update failed' }, { status: 500 })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const currentUser = await getSessionUser(supabase)

    if (!currentUser || (currentUser as { role: string }).role !== 'super_admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const cu = currentUser as { id: string }
    if (id === cu.id) {
      return NextResponse.json({ error: 'Cannot delete your own account' }, { status: 400 })
    }

    await supabase.from('admin_sessions').delete().eq('admin_user_id', id)
    const { error } = await supabase.from('admin_users').delete().eq('id', id)
    if (error) return NextResponse.json({ error: 'Delete failed' }, { status: 500 })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
