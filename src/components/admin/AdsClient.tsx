'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, EyeOff, Megaphone, BarChart2 } from 'lucide-react'
import { format } from 'date-fns'

interface Ad {
  id: string
  title: string
  content: string | null
  media_url: string | null
  cta_label: string | null
  cta_url: string | null
  ad_type: string
  position: string
  is_active: boolean
  is_paused: boolean
  background_color: string | null
  text_color: string | null
  impressions: number
  clicks: number
  start_at: string | null
  end_at: string | null
  created_at: string
}

export default function AdsClient({ ads: initialAds }: { ads: Ad[] }) {
  const [ads, setAds] = useState(initialAds)
  const [showModal, setShowModal] = useState(false)
  const [editingAd, setEditingAd] = useState<Ad | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const method = editingAd ? 'PATCH' : 'POST'
    const url = editingAd ? `/api/admin/ads/${editingAd.id}` : '/api/admin/ads'

    const res = await fetch(url, { method, body: formData })
    const data = await res.json()

    if (data.error) {
      setError(data.error)
    } else {
      if (editingAd) {
        setAds(ads.map(a => a.id === editingAd.id ? data.ad : a))
      } else {
        setAds([data.ad, ...ads])
      }
      setShowModal(false)
      setEditingAd(null)
    }
    setLoading(false)
  }

  async function toggleActive(id: string, current: boolean) {
    const formData = new FormData()
    formData.append('is_active', (!current).toString())
    const res = await fetch(`/api/admin/ads/${id}`, { method: 'PATCH', body: formData })
    if (res.ok) setAds(ads.map(a => a.id === id ? { ...a, is_active: !current } : a))
  }

  async function deleteAd(id: string) {
    if (!confirm('Delete this ad?')) return
    const res = await fetch(`/api/admin/ads/${id}`, { method: 'DELETE' })
    if (res.ok) setAds(ads.filter(a => a.id !== id))
  }

  const typeColors: Record<string, string> = {
    banner: 'bg-blue-500/10 text-blue-400',
    popup: 'bg-purple-500/10 text-purple-400',
    floating: 'bg-orange-500/10 text-orange-400',
    inline: 'bg-green-500/10 text-green-400',
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={() => { setEditingAd(null); setShowModal(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Ad
        </button>
      </div>

      {ads.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No ads yet. Create your first advertisement!</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">AD</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">TYPE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">PERFORMANCE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">SCHEDULE</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">STATUS</th>
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {ads.map(ad => (
                <tr key={ad.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-4 py-3">
                    <p className="text-white text-sm font-medium">{ad.title}</p>
                    {ad.content && <p className="text-gray-500 text-xs truncate max-w-[200px]">{ad.content}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${typeColors[ad.ad_type] || 'bg-gray-700 text-gray-400'}`}>
                      {ad.ad_type}
                    </span>
                    <p className="text-gray-600 text-xs mt-0.5">{ad.position}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-gray-400">{ad.impressions || 0} views</span>
                      <span className="text-[#c8a96e]">{ad.clicks || 0} clicks</span>
                      {ad.impressions > 0 && (
                        <span className="text-green-400">
                          {((ad.clicks / ad.impressions) * 100).toFixed(1)}% CTR
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-gray-500">
                      {ad.start_at ? format(new Date(ad.start_at), 'MMM d') : 'Always'}
                      {ad.end_at ? ` → ${format(new Date(ad.end_at), 'MMM d')}` : ''}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${ad.is_active && !ad.is_paused ? 'bg-green-500/10 text-green-400' : 'bg-gray-700 text-gray-500'}`}>
                      {ad.is_paused ? 'Paused' : ad.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleActive(ad.id, ad.is_active)}
                        className="text-gray-400 hover:text-white p-1 rounded transition-colors"
                        title={ad.is_active ? 'Deactivate' : 'Activate'}
                      >
                        {ad.is_active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => { setEditingAd(ad); setShowModal(true) }}
                        className="text-gray-400 hover:text-white p-1 rounded transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAd(ad.id)}
                        className="text-red-400 hover:text-red-300 p-1 rounded transition-colors"
                      >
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

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-white font-semibold text-lg mb-5">
                {editingAd ? 'Edit Advertisement' : 'Create Advertisement'}
              </h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Title *</label>
                  <input type="text" name="title" required defaultValue={editingAd?.title}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="Summer Special Offer" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Content</label>
                  <textarea name="content" rows={2} defaultValue={editingAd?.content || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                    placeholder="Get 20% off all cold brews this week!" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Ad Type *</label>
                    <select name="ad_type" required defaultValue={editingAd?.ad_type || 'banner'}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                      <option value="banner">Banner</option>
                      <option value="popup">Popup</option>
                      <option value="floating">Floating</option>
                      <option value="inline">Inline</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Position</label>
                    <select name="position" defaultValue={editingAd?.position || 'top'}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                      <option value="top">Top</option>
                      <option value="bottom">Bottom</option>
                      <option value="sidebar">Sidebar</option>
                      <option value="center">Center</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">CTA Label</label>
                    <input type="text" name="cta_label" defaultValue={editingAd?.cta_label || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="Shop Now" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">CTA URL</label>
                    <input type="text" name="cta_url" defaultValue={editingAd?.cta_url || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="/menu" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Background Color</label>
                    <input type="color" name="background_color" defaultValue={editingAd?.background_color || '#c8a96e'}
                      className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg px-2 cursor-pointer" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Text Color</label>
                    <input type="color" name="text_color" defaultValue={editingAd?.text_color || '#0d0700'}
                      className="w-full h-10 bg-gray-800 border border-gray-700 rounded-lg px-2 cursor-pointer" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Start Date</label>
                    <input type="datetime-local" name="start_at" defaultValue={editingAd?.start_at?.slice(0, 16) || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">End Date</label>
                    <input type="datetime-local" name="end_at" defaultValue={editingAd?.end_at?.slice(0, 16) || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                  <input type="checkbox" name="is_active" defaultChecked={editingAd?.is_active ?? true} className="rounded" />
                  Active (visible on site)
                </label>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowModal(false); setEditingAd(null); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save Ad'}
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
