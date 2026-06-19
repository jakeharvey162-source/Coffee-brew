'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Coffee, Tag, Eye, EyeOff, Star } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  sort_order: number
  is_active: boolean
}

interface MenuItem {
  id: string
  category_id: string | null
  name: string
  slug: string
  description: string | null
  price: number | null
  image_url: string | null
  is_featured: boolean
  is_seasonal: boolean
  is_available: boolean
  sort_order: number
  menu_categories?: { name: string } | null
}

interface MenusClientProps {
  categories: Category[]
  items: MenuItem[]
}

export default function MenusClient({ categories: initialCategories, items: initialItems }: MenusClientProps) {
  const [categories, setCategories] = useState(initialCategories)
  const [items, setItems] = useState(initialItems)
  const [activeTab, setActiveTab] = useState<'items' | 'categories'>('items')
  const [showItemModal, setShowItemModal] = useState(false)
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(i => i.category_id === selectedCategory)

  async function handleSaveItem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const method = editingItem ? 'PATCH' : 'POST'
    const url = editingItem ? `/api/admin/menu-items/${editingItem.id}` : '/api/admin/menu-items'

    const res = await fetch(url, { method, body: formData })
    const data = await res.json()

    if (data.error) {
      setError(data.error)
    } else {
      if (editingItem) {
        setItems(items.map(i => i.id === editingItem.id ? data.item : i))
      } else {
        setItems([data.item, ...items])
      }
      setShowItemModal(false)
      setEditingItem(null)
    }
    setLoading(false)
  }

  async function handleDeleteItem(id: string) {
    if (!confirm('Delete this menu item?')) return
    const res = await fetch(`/api/admin/menu-items/${id}`, { method: 'DELETE' })
    if (res.ok) setItems(items.filter(i => i.id !== id))
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['items', 'categories'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              activeTab === tab
                ? 'bg-[#c8a96e] text-[#0d0700]'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'items' && (
        <div>
          {/* Filter + Add */}
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${selectedCategory === 'all' ? 'bg-[#c8a96e] text-[#0d0700]' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
              >
                All ({items.length})
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${selectedCategory === cat.id ? 'bg-[#c8a96e] text-[#0d0700]' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <button
              onClick={() => { setEditingItem(null); setShowItemModal(true) }}
              className="ml-auto flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </button>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                {item.image_url ? (
                  <div className="h-40 bg-gray-800 overflow-hidden">
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-40 bg-gray-800 flex items-center justify-center">
                    <Coffee className="w-8 h-8 text-gray-600" />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-white font-medium text-sm">{item.name}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{item.menu_categories?.name || 'Uncategorized'}</p>
                    </div>
                    <p className="text-[#c8a96e] font-semibold text-sm whitespace-nowrap">
                      {item.price ? `R${item.price}` : 'N/A'}
                    </p>
                  </div>
                  {item.description && (
                    <p className="text-gray-500 text-xs mt-2 line-clamp-2">{item.description}</p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    {item.is_featured && (
                      <span className="flex items-center gap-1 text-xs text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                    {item.is_seasonal && (
                      <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Seasonal</span>
                    )}
                    {!item.is_available && (
                      <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">Unavailable</span>
                    )}
                  </div>
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-800">
                    <button
                      onClick={() => { setEditingItem(item); setShowItemModal(true) }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <Edit className="w-3 h-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Coffee className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No menu items yet. Add your first item!</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'categories' && (
        <div>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowCategoryModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Category
            </button>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">CATEGORY</th>
                  <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ITEMS</th>
                  <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">STATUS</th>
                  <th className="text-left text-gray-500 text-xs font-medium px-4 py-3">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(cat => (
                  <tr key={cat.id} className="border-b border-gray-800/50">
                    <td className="px-4 py-3">
                      <p className="text-white text-sm font-medium">{cat.name}</p>
                      <p className="text-gray-500 text-xs">{cat.slug}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-400 text-sm">
                        {items.filter(i => i.category_id === cat.id).length}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${cat.is_active ? 'bg-green-500/10 text-green-400' : 'bg-gray-700 text-gray-500'}`}>
                        {cat.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-gray-400 hover:text-white p-1 rounded transition-colors">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Item Modal */}
      <AnimatePresence>
        {showItemModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-white font-semibold text-lg mb-5">
                {editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
              </h3>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm">{error}</div>
              )}

              <form onSubmit={handleSaveItem} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Item Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={editingItem?.name}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="e.g. Flat White"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Category</label>
                  <select
                    name="category_id"
                    defaultValue={editingItem?.category_id || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Description</label>
                  <textarea
                    name="description"
                    rows={3}
                    defaultValue={editingItem?.description || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60 resize-none"
                    placeholder="Describe this item..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Price (ZAR)</label>
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    defaultValue={editingItem?.price || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="e.g. 45.00"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Image URL</label>
                  <input
                    type="url"
                    name="image_url"
                    defaultValue={editingItem?.image_url || ''}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#c8a96e]/60"
                    placeholder="https://..."
                  />
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                    <input type="checkbox" name="is_featured" defaultChecked={editingItem?.is_featured} className="rounded" />
                    Featured
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                    <input type="checkbox" name="is_seasonal" defaultChecked={editingItem?.is_seasonal} className="rounded" />
                    Seasonal
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                    <input type="checkbox" name="is_available" defaultChecked={editingItem?.is_available ?? true} className="rounded" />
                    Available
                  </label>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => { setShowItemModal(false); setEditingItem(null); setError('') }}
                    className="flex-1 px-4 py-2.5 bg-gray-800 text-gray-300 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2.5 bg-[#c8a96e] text-[#0d0700] rounded-lg text-sm font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Saving...' : 'Save Item'}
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
