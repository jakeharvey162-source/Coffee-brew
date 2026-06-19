import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { ADMIN_COOKIE_NAME, SESSION_DURATION } from '@/lib/auth/admin-auth'
import { v4 as uuidv4 } from 'uuid'

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const salt = process.env.ADMIN_PASSWORD_SALT || 'coffee_brew_salt_2024'
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const fullName = formData.get('full_name') as string
    const whatsappNumber = formData.get('whatsapp_number') as string
    const setupKey = formData.get('setup_key') as string

    const validSetupKey = process.env.SUPER_ADMIN_SETUP_KEY || 'coffee_brew_setup_2024'
    if (setupKey !== validSetupKey) {
      return NextResponse.json({ error: 'Invalid setup key.' }, { status: 403 })
    }

    if (!email || !password || !fullName) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: existingSuperAdmin } = await supabase
      .from('admin_users')
      .select('id')
      .eq('role', 'super_admin')
      .limit(1)

    if (existingSuperAdmin && existingSuperAdmin.length > 0) {
      return NextResponse.json({ error: 'A Super Admin already exists.' }, { status: 409 })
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

    const { data: newUser, error } = await supabase
      .from('admin_users')
      .insert({
        email,
        password_hash: passwordHash,
        full_name: fullName,
        role: 'super_admin',
        whatsapp_number: whatsappNumber || null,
        is_active: true,
        is_suspended: false,
      })
      .select()
      .single()

    if (error) {
      console.error('Register error:', error)
      return NextResponse.json({ error: 'Failed to create account.' }, { status: 500 })
    }

    const token = uuidv4()
    const expiresAt = new Date(Date.now() + SESSION_DURATION)

    await supabase.from('admin_sessions').insert({
      admin_user_id: newUser.id,
      token,
      expires_at: expiresAt.toISOString(),
    })

    const cookieStore = await cookies()
    cookieStore.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: expiresAt,
      path: '/',
    })

    return NextResponse.json({ success: true, role: 'super_admin' })
  } catch (err) {
    console.error('Register error:', err)
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 })
  }
}
