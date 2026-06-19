import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { ADMIN_COOKIE_NAME } from '@/lib/auth/admin-auth'
import { v4 as uuidv4 } from 'uuid'

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const salt = process.env.ADMIN_PASSWORD_SALT || 'coffee_brew_salt_2024'
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

async function getSessionUser(supabase: ReturnType<typeof createClient> extends Promise<infer T> ? T : never) {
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

// GET - list all admin users
export async function GET() {
  try {
    const supabase = await createClient()
    const currentUser = await getSessionUser(supabase)

    if (!currentUser || (currentUser as { role: string }).role !== 'super_admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { data: users, error } = await supabase
      .from('admin_users')
      .select('id, email, full_name, role, is_active, is_suspended, whatsapp_number, avatar_url, last_login_at, created_at')
      .order('created_at', { ascending: false })

    if (error) return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })

    return NextResponse.json({ users })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// POST - create new admin user
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const currentUser = await getSessionUser(supabase)

    if (!currentUser || (currentUser as { role: string }).role !== 'super_admin') {
      return NextResponse.json({ error: 'Only Super Admin can create admin accounts.' }, { status: 403 })
    }

    const formData = await request.formData()
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const fullName = formData.get('full_name') as string
    const role = formData.get('role') as string
    const whatsappNumber = formData.get('whatsapp_number') as string

    if (!email || !password || !fullName || !role) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 })
    }

    const { data: existingUser } = await supabase
      .from('admin_users')
      .select('id')
      .eq('email', email)
      .single()

    if (existingUser) {
      return NextResponse.json({ error: 'Email already in use.' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const creatorUser = currentUser as { id: string }

    const { data: newUser, error } = await supabase
      .from('admin_users')
      .insert({
        email,
        password_hash: passwordHash,
        full_name: fullName,
        role,
        whatsapp_number: whatsappNumber || null,
        is_active: true,
        is_suspended: false,
        created_by: creatorUser.id,
      })
      .select('id, email, full_name, role, is_active, whatsapp_number, created_at')
      .single()

    if (error) {
      console.error('Create user error:', error)
      return NextResponse.json({ error: 'Failed to create admin account.' }, { status: 500 })
    }

    // Audit log
    await supabase.from('admin_audit_logs').insert({
      admin_user_id: creatorUser.id,
      action: 'create_admin_user',
      resource_type: 'admin_users',
      resource_id: newUser.id,
      new_data: { email, role, full_name: fullName },
    })

    return NextResponse.json({ success: true, user: newUser })
  } catch (err) {
    console.error('Create user error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
