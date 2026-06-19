'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface GalleryItem {
  id: string
  title: string | null
  media_url: string
  media_type: string
}

export default function GalleryPreview({ items }: { items: GalleryItem[] }) {
  if (!items.length) return null

  return (
    <section className="py-24 bg-white dark:bg-[#0d0700]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif">
            Moments Worth Savoring
          </h2>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.slice(0, 8).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              style={{ aspectRatio: i === 0 ? '1/1' : '1/1' }}
            >
              <img
                src={item.media_url}
                alt={item.title || 'Gallery'}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1a0a00] dark:border-[#c8a96e] text-[#1a0a00] dark:text-[#c8a96e] rounded-lg font-semibold hover:bg-[#1a0a00] hover:text-[#c8a96e] dark:hover:bg-[#c8a96e] dark:hover:text-[#0d0700] transition-all"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
