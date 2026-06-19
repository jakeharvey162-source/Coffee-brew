'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Play } from 'lucide-react'

interface GalleryItem {
  id: string
  title: string | null
  media_url: string
  media_type: string
  category_id: string | null
}

interface GalleryCategory {
  id: string
  name: string
  slug: string
}

export default function GalleryPageClient({ items, categories }: { items: GalleryItem[]; categories: GalleryCategory[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  const filtered = activeCategory === 'all' ? items : items.filter(i => i.category_id === activeCategory)

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Visual Stories</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Gallery</h1>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === 'all' ? 'bg-[#1a0a00] text-[#c8a96e]' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-[#e8ddd5] dark:border-gray-700'}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat.id ? 'bg-[#1a0a00] text-[#c8a96e]' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-[#e8ddd5] dark:border-gray-700'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
              onClick={() => setLightbox(item)}
            >
              {item.media_type === 'video' ? (
                <div className="relative bg-gray-900 aspect-video">
                  <video src={item.media_url} className="w-full h-full object-cover" muted />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                    <Play className="w-10 h-10 text-white" />
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <img src={item.media_url} alt={item.title || 'Gallery'} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">No gallery items yet.</div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 text-white/70 hover:text-white z-10">
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="max-w-5xl max-h-[90vh] overflow-hidden rounded-xl"
            >
              {lightbox.media_type === 'video' ? (
                <video src={lightbox.media_url} controls autoPlay className="max-h-[90vh] max-w-full" />
              ) : (
                <img src={lightbox.media_url} alt={lightbox.title || ''} className="max-h-[90vh] max-w-full object-contain" />
              )}
              {lightbox.title && (
                <p className="text-white text-center mt-3 text-sm">{lightbox.title}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
