'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, EyeOff, FileText } from 'lucide-react'
import { format } from 'date-fns'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  status: string
  created_at: string
  blog_categories: { name: string } | null
}

interface BlogCategory {
  id: string
  name: string
}

export default function BlogAdminClient({ posts: initial, categories, userRole }: { posts: BlogPost[]; categories: BlogCategory[]; userRole: string }) {
  const [posts, setPosts] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const method = editingPost ? 'PATCH' : 'POST'
    const url = editingPost ? `/api/admin/blog/${editingPost.id}` : '/api/admin/blog'
    const res = await fetch(url, { method, body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else {
      if (editingPost) setPosts(posts.map(p => p.id === editingPost.id ? data.post : p))
      else setPosts([data.post, ...posts])
      setShowModal(false)
      setEditingPost(null)
    }
    setLoading(false)
  }

  async function deletePost(id: string) {
    if (!confirm('Delete this post?')) return
    const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' })
    if (res.ok) setPosts(posts.filter(p => p.id !== id))
  }

  const statusColors: Record<string, string> = {
    published: 'bg-green-500/10 text-green-400',
    draft: 'bg-yellow-500/10 text-yellow-400',
    archived: 'bg-gray-500/10 text-gray-400',
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEditingPost(null); setShowModal(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No blog posts yet. Create your first post!</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">TITLE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">CATEGORY</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">STATUS</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">DATE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(post => (
                <tr key={post.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-4 py-3">
                    <p className="text-white text-sm font-medium">{post.title}</p>
                    <p className="text-gray-600 text-xs">/blog/{post.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{post.blog_categories?.name || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColors[post.status] || 'bg-gray-700 text-gray-400'}`}>{post.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{format(new Date(post.created_at), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <a href={`/blog/${post.slug}`} target="_blank" className="text-gray-400 hover:text-white p-1 rounded transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </a>
                      <button onClick={() => { setEditingPost(post); setShowModal(true) }} className="text-gray-400 hover:text-white p-1 rounded transition-colors">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => deletePost(post.id)} className="text-red-400 hover:text-red-300 p-1 rounded transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-white font-semibold text-lg mb-5">{editingPost ? 'Edit Post' : 'New Blog Post'}</h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Title *</label>
                  <input type="text" name="title" required defaultValue={editingPost?.title}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Slug</label>
                    <input type="text" name="slug" defaultValue={editingPost?.slug}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="auto-generated-from-title" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Category</label>
                    <select name="category_id" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                      <option value="">No category</option>
                      {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Excerpt</label>
                  <textarea name="excerpt" rows={2} defaultValue={editingPost?.excerpt || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                    placeholder="Brief summary of the post..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Content (HTML)</label>
                  <textarea name="content" rows={8}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none font-mono"
                    placeholder="<p>Your blog post content here...</p>" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Featured Image URL</label>
                  <input type="url" name="featured_image"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Status</label>
                  <select name="status" defaultValue={editingPost?.status || 'draft'}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowModal(false); setEditingPost(null); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save Post'}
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
