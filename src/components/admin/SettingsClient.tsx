'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Globe, Phone, Palette, Share2, Bot, CheckCircle } from 'lucide-react'

interface SettingsClientProps {
  settings: Record<string, string>
  themes: Array<{ id: string; name: string; is_active: boolean; colors: Record<string, string> }>
}

export default function SettingsClient({ settings, themes }: SettingsClientProps) {
  const [activeTab, setActiveTab] = useState('general')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [formData, setFormData] = useState(settings)

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'contact', label: 'Contact', icon: Phone },
    { id: 'social', label: 'Social Media', icon: Share2 },
    { id: 'theme', label: 'Theme & Design', icon: Palette },
    { id: 'ai', label: 'AI & Integrations', icon: Bot },
  ]

  async function handleSave() {
    setSaving(true)
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
    setSaving(false)
  }

  function update(key: string, value: string) {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-[#c8a96e] text-[#0d0700]'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        {activeTab === 'general' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-4">General Settings</h3>
            {[
              { key: 'site_name', label: 'Shop Name', placeholder: 'Coffee Brew' },
              { key: 'site_tagline', label: 'Tagline', placeholder: 'Crafted with Passion' },
              { key: 'site_description', label: 'Site Description', placeholder: 'Premium coffee experience...' },
              { key: 'currency_symbol', label: 'Currency Symbol', placeholder: 'R' },
              { key: 'timezone', label: 'Timezone', placeholder: 'Africa/Johannesburg' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm text-gray-400 mb-1.5">{field.label}</label>
                <input
                  type="text"
                  value={formData[field.key] || ''}
                  onChange={e => update(field.key, e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-4">Contact Information</h3>
            {[
              { key: 'contact_email', label: 'Contact Email', type: 'email', placeholder: 'hello@coffeebrew.co.za' },
              { key: 'contact_phone', label: 'Phone Number', type: 'tel', placeholder: '+27 11 000 0000' },
              { key: 'whatsapp_number', label: 'WhatsApp Number', type: 'tel', placeholder: '+27 82 000 0000' },
              { key: 'google_maps_api_key', label: 'Google Maps API Key', type: 'text', placeholder: 'AIza...' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm text-gray-400 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  value={formData[field.key] || ''}
                  onChange={e => update(field.key, e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'social' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-4">Social Media Links</h3>
            {[
              { key: 'instagram_url', label: 'Instagram URL', placeholder: 'https://instagram.com/coffeebrew' },
              { key: 'facebook_url', label: 'Facebook URL', placeholder: 'https://facebook.com/coffeebrew' },
              { key: 'tiktok_url', label: 'TikTok URL', placeholder: 'https://tiktok.com/@coffeebrew' },
              { key: 'youtube_url', label: 'YouTube URL', placeholder: 'https://youtube.com/@coffeebrew' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm text-gray-400 mb-1.5">{field.label}</label>
                <input
                  type="url"
                  value={formData[field.key] || ''}
                  onChange={e => update(field.key, e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-4">Theme & Design</h3>
            <p className="text-gray-400 text-sm">Active theme controls your site&apos;s colors, fonts, and visual style.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {themes.map(theme => (
                <div
                  key={theme.id}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    theme.is_active
                      ? 'border-[#c8a96e] bg-[#c8a96e]/5'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-white font-medium">{theme.name}</p>
                    {theme.is_active && (
                      <span className="text-xs text-[#c8a96e] bg-[#c8a96e]/10 px-2 py-0.5 rounded-full">Active</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {Object.entries(theme.colors).slice(0, 5).map(([key, color]) => (
                      <div
                        key={key}
                        className="w-6 h-6 rounded-full border border-gray-700"
                        style={{ backgroundColor: color as string }}
                        title={key}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-4">AI & Integrations</h3>
            <div className="bg-[#c8a96e]/5 border border-[#c8a96e]/20 rounded-lg p-4 mb-4">
              <p className="text-[#c8a96e] text-sm font-medium">AI Integration Status</p>
              <p className="text-gray-400 text-xs mt-1">
                The AI assistant uses Gemini API configured via environment variables.
                It reads live database content to provide accurate responses.
              </p>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div>
                <p className="text-white text-sm font-medium">AI Assistant</p>
                <p className="text-gray-500 text-xs">Customer-facing chat assistant</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.ai_enabled === 'true'}
                  onChange={e => update('ai_enabled', e.target.checked.toString())}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#c8a96e]" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div>
                <p className="text-white text-sm font-medium">Analytics Tracking</p>
                <p className="text-gray-500 text-xs">Track visitor behavior and conversions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.analytics_enabled === 'true'}
                  onChange={e => update('analytics_enabled', e.target.checked.toString())}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#c8a96e]" />
              </label>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-800">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-1.5 text-green-400 text-sm"
            >
              <CheckCircle className="w-4 h-4" />
              Settings saved!
            </motion.span>
          )}
        </div>
      </div>
    </div>
  )
}
