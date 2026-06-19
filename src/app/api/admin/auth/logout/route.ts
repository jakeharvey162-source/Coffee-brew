import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { ADMIN_COOKIE_NAME } from '@/lib/auth/admin-auth'

export async function POST() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

    if (token) {
      const supabase = await createClient()
      await supabase.from('admin_sessions').delete().eq('token', token)
      cookieStore.delete(ADMIN_COOKIE_NAME)
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 })
  }
}
