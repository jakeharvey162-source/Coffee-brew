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

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: user, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single()

    if (error || !user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }

    if (!user.is_active) {
      return NextResponse.json({ error: 'Your account has been deactivated.' }, { status: 403 })
    }

    if (user.is_suspended) {
      return NextResponse.json({ error: 'Your account has been suspended.' }, { status: 403 })
    }

    const inputHash = await hashPassword(password)
    if (inputHash !== user.password_hash) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }

    const token = uuidv4()
    const expiresAt = new Date(Date.now() + SESSION_DURATION)

    await supabase.from('admin_sessions').insert({
      admin_user_id: user.id,
      token,
      expires_at: expiresAt.toISOString(),
    })

    await supabase
      .from('admin_users')
      .update({ last_login_at: new Date().toISOString() })
      .eq('id', user.id)

    const cookieStore = await cookies()
    cookieStore.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: expiresAt,
      path: '/',
    })

    return NextResponse.json({ success: true, role: user.role })
  } catch (err) {
    console.error('Login error:', err)
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 })
  }
}
