'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Table } from 'lucide-react'

interface Column {
  key: string
  label: string
  format?: (value: unknown) => string
}

interface Field {
  name: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'url' | 'email' | 'date' | 'time' | 'select' | 'checkbox'
  required?: boolean
  options?: { value: string; label: string }[]
  placeholder?: string
}

interface SimpleAdminTableProps {
  title: string
  items: Record<string, unknown>[]
  columns: Column[]
  apiPath: string
  fields: Field[]
}

export default function SimpleAdminTable({ title, items: initial, columns, apiPath, fields }: SimpleAdminTableProps) {
  const [items, setItems] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const method = editing ? 'PATCH' : 'POST'
    const url = editing ? `${apiPath}/${editing.id}` : apiPath
    const res = await fetch(url, { method, body: formData })
    const data = await res.json()
    if (data.error) setError(data.error)
    else {
      const item = data.item || data.data
      if (editing) setItems(items.map(i => i.id === editing.id ? item : i))
      else setItems([item, ...items])
      setShowModal(false)
      setEditing(null)
    }
    setLoading(false)
  }

  async function deleteItem(id: unknown) {
    if (!confirm('Delete this item?')) return
    const res = await fetch(`${apiPath}/${id}`, { method: 'DELETE' })
    if (res.ok) setItems(items.filter(i => i.id !== id))
  }

  function getCellValue(item: Record<string, unknown>, col: Column): string {
    const value = item[col.key]
    if (col.format) return col.format(value)
    if (value === null || value === undefined) return '—'
    if (typeof value === 'boolean') return value ? 'Yes' : 'No'
    return String(value)
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEditing(null); setShowModal(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors">
          <Plus className="w-4 h-4" /> Add {title.replace(/s$/, '')}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 text-gray-500 bg-gray-900 border border-gray-800 rounded-xl">
          <Table className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No {title.toLowerCase()} yet.</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="border-b border-gray-800">
                {columns.map(col => (
                  <th key={col.key} className="text-left text-gray-500 text-xs font-medium px-4 py-3 uppercase tracking-wider">{col.label}</th>
                ))}
                <th className="text-left text-gray-500 text-xs font-medium px-4 py-3 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={String(item.id)} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  {columns.map(col => (
                    <td key={col.key} className="px-4 py-3 text-gray-300 text-sm max-w-[200px] truncate">
                      {getCellValue(item, col)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setEditing(item); setShowModal(true) }} className="text-gray-400 hover:text-white p-1 rounded transition-colors">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => deleteItem(item.id)} className="text-red-400 hover:text-red-300 p-1 rounded transition-colors">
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
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-white font-semibold text-lg mb-5">{editing ? `Edit ${title.replace(/s$/, '')}` : `New ${title.replace(/s$/, '')}`}</h3>
              {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>}
              <form onSubmit={handleSave} className="space-y-4">
                {fields.map(field => (
                  <div key={field.name}>
                    <label className="block text-sm text-gray-400 mb-1.5">{field.label}{field.required && ' *'}</label>
                    {field.type === 'textarea' ? (
                      <textarea name={field.name} required={field.required} rows={3}
                        defaultValue={editing ? String(editing[field.name] || '') : ''}
                        placeholder={field.placeholder}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none" />
                    ) : field.type === 'select' ? (
                      <select name={field.name} defaultValue={editing ? String(editing[field.name] || '') : ''}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60">
                        {field.options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    ) : field.type === 'checkbox' ? (
                      <input type="checkbox" name={field.name} defaultChecked={editing ? Boolean(editing[field.name]) : false}
                        className="w-4 h-4 accent-[#c8a96e]" />
                    ) : (
                      <input type={field.type} name={field.name} required={field.required}
                        defaultValue={editing ? String(editing[field.name] || '') : ''}
                        placeholder={field.placeholder}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60" />
                    )}
                  </div>
                ))}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowModal(false); setEditing(null); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50">
                    {loading ? 'Saving...' : 'Save'}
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
