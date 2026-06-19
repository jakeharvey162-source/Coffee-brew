'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, FileText } from 'lucide-react'
import { format } from 'date-fns'

interface CustomPage {
  id: string
  title: string
  slug: string
  content: string | null
  status: string
  created_at: string
}

export default function PagesAdminClient({ pages: initial }: { pages: CustomPage[] }) {
  const [pages, setPages] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<CustomPage | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const method = editing ? 'PATCH' : 'POST'
    const url = editing ? `/api/admin/pages/${editing.id}` : '/api/admin/pages'
    const res = await fetch(url, { method, body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else {
      if (editing) setPages(pages.map(p => p.id === editing.id ? data.page : p))
      else setPages([data.page, ...pages])
      setShowModal(false)
      setEditing(null)
    }
    setLoading(false)
  }

  async function deletePage(id: string) {
    if (!confirm('Delete this page?')) return
    const res = await fetch(`/api/admin/pages/${id}`, { method: 'DELETE' })
    if (res.ok) setPages(pages.filter(p => p.id !== id))
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEditing(null); setShowModal(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors">
          <Plus className="w-4 h-4" /> New Page
        </button>
      </div>

      {pages.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No custom pages yet.</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">TITLE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">SLUG</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">STATUS</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">CREATED</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {pages.map(page => (
                <tr key={page.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-4 py-3 text-white text-sm font-medium">{page.title}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">/p/{page.slug}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${page.status === 'published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                      {page.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{format(new Date(page.created_at), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <a href={`/p/${page.slug}`} target="_blank" className="text-gray-400 hover:text-white p-1 rounded">
                        <Eye className="w-3.5 h-3.5" />
                      </a>
                      <button onClick={() => { setEditing(page); setShowModal(true) }} className="text-gray-400 hover:text-white p-1 rounded">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => deletePage(page.id)} className="text-red-400 hover:text-red-300 p-1 rounded">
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
              <h3 className="text-white font-semibold text-lg mb-5">{editing ? 'Edit Page' : 'New Page'}</h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Page Title *</label>
                  <input type="text" name="title" required defaultValue={editing?.title}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Slug (URL path)</label>
                  <input type="text" name="slug" defaultValue={editing?.slug}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="auto-generated-from-title" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Content (HTML)</label>
                  <textarea name="content" rows={10} defaultValue={editing?.content || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none font-mono"
                    placeholder="<h1>Page Title</h1><p>Content here...</p>" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Status</label>
                  <select name="status" defaultValue={editing?.status || 'draft'}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowModal(false); setEditing(null); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save Page'}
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
