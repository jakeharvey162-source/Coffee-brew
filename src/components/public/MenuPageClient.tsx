'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Star } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
}

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number | null
  image_url: string | null
  is_featured: boolean
  is_new: boolean
  is_vegetarian: boolean
  is_vegan: boolean
  calories: number | null
  menu_categories: { name: string; slug: string } | null
}

export default function MenuPageClient({ categories, items }: { categories: Category[]; items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filtered = items.filter(item => {
    const matchCat = activeCategory === 'all' || item.menu_categories?.slug === activeCategory
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.description?.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      {/* Hero */}
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Our Offerings</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-4">The Menu</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Crafted with precision, sourced with care. Every item tells a story.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search menu..."
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-gray-900 border border-[#e8ddd5] dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#c8a96e]/60"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-[#1a0a00] text-[#c8a96e]'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-[#e8ddd5] dark:border-gray-700 hover:border-[#c8a96e]/40'
            }`}
          >
            All Items
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.slug
                  ? 'bg-[#1a0a00] text-[#c8a96e]'
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-[#e8ddd5] dark:border-gray-700 hover:border-[#c8a96e]/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p>No items found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-[#e8ddd5] dark:border-gray-800 group hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-[#f5ede6] dark:bg-gray-800 overflow-hidden relative">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl">☕</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {item.is_new && (
                      <span className="bg-[#c8a96e] text-[#0d0700] text-[10px] font-bold px-2 py-0.5 rounded-full">NEW</span>
                    )}
                    {item.is_featured && (
                      <span className="bg-[#1a0a00] text-[#c8a96e] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5" /> FEATURED
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-[#1a0a00] dark:text-white font-semibold text-sm leading-tight">{item.name}</h3>
                    {item.price && (
                      <span className="text-[#c8a96e] font-bold text-sm flex-shrink-0">R{item.price.toFixed(2)}</span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed line-clamp-2 mt-1">{item.description}</p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    {item.is_vegetarian && <span className="text-green-500 text-[10px] bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">🌿 Veg</span>}
                    {item.is_vegan && <span className="text-green-600 text-[10px] bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">🌱 Vegan</span>}
                    {item.calories && <span className="text-gray-400 text-[10px] ml-auto">{item.calories} cal</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
