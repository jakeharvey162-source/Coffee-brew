'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ADMIN_COOKIE_NAME, SESSION_DURATION } from './admin-auth'
import { v4 as uuidv4 } from 'uuid'

// Hash password using Web Crypto API
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + process.env.ADMIN_PASSWORD_SALT || 'coffee_brew_salt_2024')
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const inputHash = await hashPassword(password)
  return inputHash === hash
}

export async function superAdminRegister(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('full_name') as string
  const whatsappNumber = formData.get('whatsapp_number') as string
  const setupKey = formData.get('setup_key') as string

  // Validate setup key to prevent unauthorized super admin creation
  if (setupKey !== process.env.SUPER_ADMIN_SETUP_KEY) {
    return { error: 'Invalid setup key. Contact your system administrator.' }
  }

  if (!email || !password || !fullName) {
    return { error: 'All fields are required.' }
  }

  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters.' }
  }

  const supabase = await createClient()

  // Check if super admin already exists
  const { data: existingSuperAdmin } = await supabase
    .from('admin_users')
    .select('id')
    .eq('role', 'super_admin')
    .limit(1)

  if (existingSuperAdmin && existingSuperAdmin.length > 0) {
    return { error: 'A Super Admin already exists. Contact your system administrator.' }
  }

  // Check if email already exists
  const { data: existingUser } = await supabase
    .from('admin_users')
    .select('id')
    .eq('email', email)
    .single()

  if (existingUser) {
    return { error: 'An account with this email already exists.' }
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
    return { error: 'Failed to create account. Please try again.' }
  }

  // Create session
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

  redirect('/admin/dashboard')
}

export async function adminLogin(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const supabase = await createClient()

  const { data: user, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('email', email)
    .single()

  if (error || !user) {
    return { error: 'Invalid email or password.' }
  }

  if (!user.is_active) {
    return { error: 'Your account has been deactivated. Contact your administrator.' }
  }

  if (user.is_suspended) {
    return { error: 'Your account has been suspended. Contact your administrator.' }
  }

  const isValid = await verifyPassword(password, user.password_hash)
  if (!isValid) {
    return { error: 'Invalid email or password.' }
  }

  // Create session
  const token = uuidv4()
  const expiresAt = new Date(Date.now() + SESSION_DURATION)

  await supabase.from('admin_sessions').insert({
    admin_user_id: user.id,
    token,
    expires_at: expiresAt.toISOString(),
  })

  // Update last login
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

  redirect('/admin/dashboard')
}

export async function adminLogout() {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (token) {
    const supabase = await createClient()
    await supabase.from('admin_sessions').delete().eq('token', token)
    cookieStore.delete(ADMIN_COOKIE_NAME)
  }

  redirect('/admin/login')
}

export async function createAdminUser(formData: FormData) {
  // Only super admin can create other admins
  const supabase = await createClient()
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (!token) return { error: 'Unauthorized' }

  const { data: session } = await supabase
    .from('admin_sessions')
    .select('*, admin_users(*)')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (!session || (session.admin_users as { role: string }).role !== 'super_admin') {
    return { error: 'Only Super Admin can create admin accounts.' }
  }

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('full_name') as string
  const role = formData.get('role') as string
  const whatsappNumber = formData.get('whatsapp_number') as string

  if (!email || !password || !fullName || !role) {
    return { error: 'All fields are required.' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters.' }
  }

  // Check if email already exists
  const { data: existingUser } = await supabase
    .from('admin_users')
    .select('id')
    .eq('email', email)
    .single()

  if (existingUser) {
    return { error: 'An account with this email already exists.' }
  }

  const passwordHash = await hashPassword(password)
  const creatorUser = session.admin_users as { id: string }

  const { data: newUser, error } = await supabase
    .from('admin_users')
    .insert({
      email,
      password_hash: passwordHash,
      full_name: fullName,
      role: role as 'admin' | 'editor' | 'staff' | 'viewer',
      whatsapp_number: whatsappNumber || null,
      is_active: true,
      is_suspended: false,
      created_by: creatorUser.id,
    })
    .select()
    .single()

  if (error) {
    return { error: 'Failed to create admin account. Please try again.' }
  }

  // Log the action
  await supabase.from('admin_audit_logs').insert({
    admin_user_id: creatorUser.id,
    action: 'create_admin',
    resource_type: 'admin_users',
    resource_id: newUser.id,
    new_data: { email, role, full_name: fullName },
  })

  return { success: true, user: newUser }
}

export async function updateAdminUser(userId: string, formData: FormData) {
  const supabase = await createClient()
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (!token) return { error: 'Unauthorized' }

  const { data: session } = await supabase
    .from('admin_sessions')
    .select('*, admin_users(*)')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (!session || (session.admin_users as { role: string }).role !== 'super_admin') {
    return { error: 'Only Super Admin can update admin accounts.' }
  }

  const updates: Record<string, unknown> = {}
  const fullName = formData.get('full_name')
  const role = formData.get('role')
  const isActive = formData.get('is_active')
  const isSuspended = formData.get('is_suspended')
  const whatsappNumber = formData.get('whatsapp_number')
  const newPassword = formData.get('new_password')

  if (fullName) updates.full_name = fullName
  if (role) updates.role = role
  if (isActive !== null) updates.is_active = isActive === 'true'
  if (isSuspended !== null) updates.is_suspended = isSuspended === 'true'
  if (whatsappNumber !== null) updates.whatsapp_number = whatsappNumber || null
  if (newPassword && (newPassword as string).length >= 6) {
    updates.password_hash = await hashPassword(newPassword as string)
  }

  const { error } = await supabase
    .from('admin_users')
    .update(updates)
    .eq('id', userId)

  if (error) return { error: 'Failed to update admin account.' }

  return { success: true }
}

export async function deleteAdminUser(userId: string) {
  const supabase = await createClient()
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (!token) return { error: 'Unauthorized' }

  const { data: session } = await supabase
    .from('admin_sessions')
    .select('*, admin_users(*)')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (!session || (session.admin_users as { role: string }).role !== 'super_admin') {
    return { error: 'Only Super Admin can delete admin accounts.' }
  }

  const creatorUser = session.admin_users as { id: string }

  // Cannot delete yourself
  if (userId === creatorUser.id) {
    return { error: 'You cannot delete your own account.' }
  }

  const { error } = await supabase
    .from('admin_users')
    .delete()
    .eq('id', userId)

  if (error) return { error: 'Failed to delete admin account.' }

  return { success: true }
}
