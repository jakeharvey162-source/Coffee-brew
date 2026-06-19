'use client'

import { useState } from 'react'
import { CheckCircle, Loader2, Globe, Search } from 'lucide-react'

export default function SEOAdminClient({ settings: initial }: { settings: Record<string, string> }) {
  const [settings, setSettings] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/admin/settings', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    setSaving(false)
  }

  const seoFields = [
    { key: 'meta_title', label: 'Default Meta Title', type: 'text', placeholder: 'Coffee Brew | Premium Coffee Experience' },
    { key: 'meta_description', label: 'Default Meta Description', type: 'textarea', placeholder: 'Discover exceptional coffee at Coffee Brew...' },
    { key: 'meta_keywords', label: 'Meta Keywords', type: 'text', placeholder: 'coffee, specialty coffee, South Africa, café' },
    { key: 'og_title', label: 'Open Graph Title', type: 'text', placeholder: 'Coffee Brew' },
    { key: 'og_description', label: 'Open Graph Description', type: 'textarea', placeholder: 'Premium coffee experience...' },
    { key: 'og_image', label: 'Open Graph Image URL', type: 'url', placeholder: 'https://...' },
    { key: 'twitter_card', label: 'Twitter Card Type', type: 'select', options: ['summary', 'summary_large_image'] },
    { key: 'google_analytics_id', label: 'Google Analytics ID', type: 'text', placeholder: 'G-XXXXXXXXXX' },
    { key: 'google_tag_manager_id', label: 'Google Tag Manager ID', type: 'text', placeholder: 'GTM-XXXXXXX' },
    { key: 'google_search_console', label: 'Google Search Console Verification', type: 'text', placeholder: 'verification code' },
    { key: 'robots_txt', label: 'Custom robots.txt rules', type: 'textarea', placeholder: 'User-agent: *\nAllow: /' },
    { key: 'canonical_url', label: 'Canonical Base URL', type: 'url', placeholder: 'https://coffeebrew.co.za' },
  ]

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm">{error}</div>}

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#c8a96e]" /> Search Engine Optimization
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {seoFields.map(field => (
            <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
              <label className="block text-sm text-gray-400 mb-1.5">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  name={field.key}
                  defaultValue={settings[field.key] || ''}
                  rows={3}
                  placeholder={field.placeholder}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                />
              ) : field.type === 'select' ? (
                <select
                  name={field.key}
                  defaultValue={settings[field.key] || field.options?.[0]}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                >
                  {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              ) : (
                <input
                  type={field.type}
                  name={field.key}
                  defaultValue={settings[field.key] || ''}
                  placeholder={field.placeholder}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> :
           saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> :
           <><Globe className="w-4 h-4" /> Save SEO Settings</>}
        </button>
      </div>
    </form>
  )
}
