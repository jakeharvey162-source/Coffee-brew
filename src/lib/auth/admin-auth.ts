import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export const ADMIN_COOKIE_NAME = 'coffee_brew_admin_session'
export const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000 // 7 days

export interface AdminUser {
  id: string
  email: string
  full_name: string | null
  role: 'super_admin' | 'admin' | 'editor' | 'staff' | 'viewer'
  is_active: boolean
  is_suspended: boolean
  permissions: Record<string, boolean>
  whatsapp_number: string | null
  avatar_url: string | null
}

export async function getAdminSession(): Promise<AdminUser | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

    if (!token) return null

    const supabase = await createClient()
    const { data: session, error } = await supabase
      .from('admin_sessions')
      .select('*, admin_users(*)')
      .eq('token', token)
      .gt('expires_at', new Date().toISOString())
      .single()

    if (error || !session) return null

    const user = session.admin_users as AdminUser
    if (!user.is_active || user.is_suspended) return null

    return user
  } catch {
    return null
  }
}

export async function requireAdminSession(): Promise<AdminUser> {
  const user = await getAdminSession()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

export async function requireSuperAdmin(): Promise<AdminUser> {
  const user = await requireAdminSession()
  if (user.role !== 'super_admin') {
    throw new Error('Forbidden: Super Admin access required')
  }
  return user
}

export function hasPermission(user: AdminUser, permission: string): boolean {
  if (user.role === 'super_admin') return true
  return user.permissions?.[permission] === true
}

export function canAccess(user: AdminUser, resource: string): boolean {
  const rolePermissions: Record<string, string[]> = {
    super_admin: ['*'],
    admin: ['pages', 'menus', 'products', 'blog', 'gallery', 'reservations', 'events', 'reviews', 'faqs', 'locations', 'ads', 'analytics', 'seo', 'media', 'careers', 'contact', 'newsletter', 'promotions', 'ai'],
    editor: ['pages', 'blog', 'gallery', 'media', 'faqs', 'reviews'],
    staff: ['reservations', 'contact', 'events'],
    viewer: ['analytics'],
  }

  if (user.role === 'super_admin') return true
  const allowed = rolePermissions[user.role] || []
  return allowed.includes(resource) || allowed.includes('*')
}
