'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Image, Eye, EyeOff } from 'lucide-react'

interface GalleryItem {
  id: string
  title: string | null
  media_url: string
  media_type: string
  is_active: boolean
  sort_order: number
}

export default function GalleryAdminClient({ items: initial }: { items: GalleryItem[] }) {
  const [items, setItems] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/admin/gallery', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else { setItems([...items, data.item]); setShowModal(false) }
    setLoading(false)
  }

  async function deleteItem(id: string) {
    if (!confirm('Delete this item?')) return
    const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' })
    if (res.ok) setItems(items.filter(i => i.id !== id))
  }

  async function toggleActive(id: string, current: boolean) {
    const formData = new FormData()
    formData.append('is_active', (!current).toString())
    const res = await fetch(`/api/admin/gallery/${id}`, { method: 'PATCH', body: formData })
    if (res.ok) setItems(items.map(i => i.id === id ? { ...i, is_active: !current } : i))
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors">
          <Plus className="w-4 h-4" /> Add Media
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <Image className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No gallery items yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {items.map(item => (
            <div key={item.id} className={`relative group rounded-xl overflow-hidden aspect-square bg-gray-800 ${!item.is_active ? 'opacity-50' : ''}`}>
              <img src={item.media_url} alt={item.title || ''} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button onClick={() => toggleActive(item.id, item.is_active)} className="p-1.5 bg-white/20 rounded-lg text-white hover:bg-white/30">
                  {item.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-1.5 bg-red-500/20 rounded-lg text-red-300 hover:bg-red-500/40">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {item.title && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
                  <p className="text-white text-xs truncate">{item.title}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-white font-semibold text-lg mb-5">Add Gallery Item</h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}
              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Media URL *</label>
                  <input type="url" name="media_url" required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Title</label>
                  <input type="text" name="title"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="Optional caption" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Type</label>
                  <select name="media_type" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                    <option value="image">Image</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowModal(false); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
                    {loading ? 'Adding...' : 'Add Item'}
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
