'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Coffee, ArrowRight } from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number | null
  image_url: string | null
  is_featured: boolean
  menu_categories?: { name: string } | null
}

export default function FeaturedMenu({ items }: { items: MenuItem[] }) {
  if (!items.length) return null

  return (
    <section className="py-24 bg-[#faf8f5] dark:bg-[#0d0700]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Our Offerings</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif">
            Featured Menu
          </h2>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#e8ddd5] dark:border-white/10"
            >
              <div className="relative h-48 overflow-hidden bg-[#f5ede6] dark:bg-white/5">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Coffee className="w-12 h-12 text-[#c8a96e]/40" />
                  </div>
                )}
                {item.menu_categories?.name && (
                  <span className="absolute top-3 left-3 bg-[#1a0a00]/80 text-[#c8a96e] text-xs px-2.5 py-1 rounded-full">
                    {item.menu_categories.name}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-[#1a0a00] dark:text-white font-semibold text-lg mb-1">{item.name}</h3>
                {item.description && (
                  <p className="text-[#6b5c52] dark:text-gray-400 text-sm line-clamp-2 mb-3">{item.description}</p>
                )}
                <div className="flex items-center justify-between">
                  {item.price && (
                    <span className="text-[#c8a96e] font-bold text-lg">R{item.price}</span>
                  )}
                  <Link
                    href={`/menu`}
                    className="text-[#1a0a00] dark:text-[#c8a96e] text-sm font-medium hover:text-[#c8a96e] dark:hover:text-white transition-colors"
                  >
                    View →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a0a00] dark:bg-[#c8a96e] text-[#c8a96e] dark:text-[#0d0700] rounded-lg font-semibold hover:bg-[#2d1a0d] dark:hover:bg-[#b8995e] transition-colors"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
