'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Shield, User, Eye, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'

interface AdminUser {
  id: string
  email: string
  full_name: string | null
  role: string
  is_active: boolean
  is_suspended: boolean
  whatsapp_number: string | null
  last_login_at: string | null
  created_at: string
}

interface AdminUsersClientProps {
  users: AdminUser[]
  currentUserId: string
}

const roleColors: Record<string, string> = {
  super_admin: 'bg-[#c8a96e]/10 text-[#c8a96e] border-[#c8a96e]/30',
  admin: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  editor: 'bg-green-500/10 text-green-400 border-green-500/30',
  staff: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  viewer: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
}

const roleIcons: Record<string, React.ElementType> = {
  super_admin: Shield,
  admin: User,
  editor: Edit,
  staff: User,
  viewer: Eye,
}

export default function AdminUsersClient({ users: initialUsers, currentUserId }: AdminUsersClientProps) {
  const [users, setUsers] = useState(initialUsers)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleCreateUser(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/admin/users', { method: 'POST', body: formData })
    const data = await res.json()

    if (data.error) {
      setError(data.error)
    } else {
      setUsers([data.user, ...users])
      setShowCreateModal(false)
      setSuccess('Admin user created successfully!')
      setTimeout(() => setSuccess(''), 3000)
    }
    setLoading(false)
  }

  async function handleToggleActive(userId: string, currentState: boolean) {
    const formData = new FormData()
    formData.append('is_active', (!currentState).toString())

    const res = await fetch(`/api/admin/users/${userId}`, { method: 'PATCH', body: formData })
    const data = await res.json()

    if (data.success) {
      setUsers(users.map(u => u.id === userId ? { ...u, is_active: !currentState } : u))
    }
  }

  async function handleDeleteUser(userId: string) {
    if (!confirm('Are you sure you want to delete this admin user? This action cannot be undone.')) return

    const res = await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' })
    const data = await res.json()

    if (data.success) {
      setUsers(users.filter(u => u.id !== userId))
      setSuccess('Admin user deleted.')
      setTimeout(() => setSuccess(''), 3000)
    }
  }

  return (
    <div>
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg p-3 mb-4 text-sm flex items-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          {success}
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-400 text-sm">{users.length} admin users</p>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Admin
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">USER</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ROLE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">STATUS</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">LAST LOGIN</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const RoleIcon = roleIcons[u.role] || User
                return (
                  <tr key={u.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#c8a96e]/10 flex items-center justify-center">
                          <span className="text-[#c8a96e] text-xs font-bold">
                            {(u.full_name || u.email).charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{u.full_name || 'No name'}</p>
                          <p className="text-gray-500 text-xs">{u.email}</p>
                          {u.whatsapp_number && (
                            <p className="text-gray-600 text-xs">{u.whatsapp_number}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border capitalize ${roleColors[u.role] || roleColors.viewer}`}>
                        <RoleIcon className="w-3 h-3" />
                        {u.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.is_suspended ? (
                        <span className="flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="w-3 h-3" /> Suspended
                        </span>
                      ) : u.is_active ? (
                        <span className="flex items-center gap-1 text-xs text-green-400">
                          <CheckCircle className="w-3 h-3" /> Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <XCircle className="w-3 h-3" /> Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-500 text-xs">
                        {u.last_login_at ? format(new Date(u.last_login_at), 'MMM d, yyyy') : 'Never'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.id !== currentUserId && u.role !== 'super_admin' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleActive(u.id, u.is_active)}
                            className={`text-xs px-2 py-1 rounded ${u.is_active ? 'text-red-400 hover:bg-red-500/10' : 'text-green-400 hover:bg-green-500/10'} transition-colors`}
                          >
                            {u.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="text-red-400 hover:bg-red-500/10 p-1 rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                      {u.id === currentUserId && (
                        <span className="text-gray-600 text-xs">You</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Admin Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-white font-semibold text-lg mb-2">Create Admin User</h3>
              <p className="text-gray-400 text-sm mb-5">
                The admin will use this email and password to log in. They do not need to register themselves.
              </p>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="jane@coffeebrew.co.za"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsapp_number"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="+27 82 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Set Password *</label>
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="Minimum 6 characters"
                  />
                  <p className="text-gray-600 text-xs mt-1">The admin will use this password to log in.</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Role *</label>
                  <select
                    name="role"
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  >
                    <option value="admin">Admin</option>
                    <option value="editor">Editor</option>
                    <option value="staff">Staff</option>
                    <option value="viewer">Viewer</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => { setShowCreateModal(false); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Creating...' : 'Create Admin'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
