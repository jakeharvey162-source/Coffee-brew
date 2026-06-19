'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, Rocket, Copy } from 'lucide-react'
import { format } from 'date-fns'

interface LandingPage {
  id: string
  title: string
  slug: string
  headline: string | null
  subheadline: string | null
  cta_text: string | null
  cta_url: string | null
  hero_image: string | null
  status: string
  created_at: string
}

export default function LandingPagesAdminClient({ pages: initial }: { pages: LandingPage[] }) {
  const [pages, setPages] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<LandingPage | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const method = editing ? 'PATCH' : 'POST'
    const url = editing ? `/api/admin/landing-pages/${editing.id}` : '/api/admin/landing-pages'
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
    if (!confirm('Delete this landing page?')) return
    const res = await fetch(`/api/admin/landing-pages/${id}`, { method: 'DELETE' })
    if (res.ok) setPages(pages.filter(p => p.id !== id))
  }

  function copyLink(slug: string) {
    const url = `${window.location.origin}/l/${slug}`
    navigator.clipboard.writeText(url)
    setCopied(slug)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEditing(null); setShowModal(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors">
          <Plus className="w-4 h-4" /> New Landing Page
        </button>
      </div>

      {pages.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <Rocket className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No landing pages yet. Create your first campaign page!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pages.map(page => (
            <div key={page.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              {page.hero_image && (
                <div className="h-32 overflow-hidden">
                  <img src={page.hero_image} alt={page.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-semibold text-sm">{page.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${page.status === 'published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                    {page.status}
                  </span>
                </div>
                {page.headline && <p className="text-gray-400 text-xs line-clamp-1 mb-3">{page.headline}</p>}
                <p className="text-gray-600 text-xs mb-3">/l/{page.slug}</p>
                <div className="flex items-center gap-2">
                  <button onClick={() => copyLink(page.slug)} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                    <Copy className="w-3 h-3" />
                    {copied === page.slug ? 'Copied!' : 'Copy link'}
                  </button>
                  <div className="ml-auto flex gap-1">
                    <a href={`/l/${page.slug}`} target="_blank" className="p-1.5 text-gray-400 hover:text-white rounded transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </a>
                    <button onClick={() => { setEditing(page); setShowModal(true) }} className="p-1.5 text-gray-400 hover:text-white rounded transition-colors">
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => deletePage(page.id)} className="p-1.5 text-red-400 hover:text-red-300 rounded transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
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
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-white font-semibold text-lg mb-5">{editing ? 'Edit Landing Page' : 'New Landing Page'}</h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Page Title *</label>
                    <input type="text" name="title" required defaultValue={editing?.title}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Slug</label>
                    <input type="text" name="slug" defaultValue={editing?.slug}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="auto-generated" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Headline</label>
                  <input type="text" name="headline" defaultValue={editing?.headline || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="Your compelling headline" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Subheadline</label>
                  <textarea name="subheadline" rows={2} defaultValue={editing?.subheadline || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                    placeholder="Supporting text..." />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">CTA Button Text</label>
                    <input type="text" name="cta_text" defaultValue={editing?.cta_text || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="Book Now" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">CTA URL</label>
                    <input type="url" name="cta_url" defaultValue={editing?.cta_url || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                      placeholder="https://..." />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Hero Image URL</label>
                  <input type="url" name="hero_image" defaultValue={editing?.hero_image || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="https://..." />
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
