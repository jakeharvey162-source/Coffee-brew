'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutSection({ settings }: { settings: Record<string, string> }) {
  return (
    <section className="py-24 bg-white dark:bg-[#0a0500]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif leading-tight mb-6">
              More Than Coffee,<br />
              <span className="text-[#c8a96e]">A Way of Life</span>
            </h2>
            <p className="text-[#6b5c52] dark:text-gray-300 text-lg leading-relaxed mb-6">
              {settings.site_description || 'We believe in the transformative power of a perfectly crafted cup. Every bean is carefully selected, every roast is precisely timed, and every cup is made with intention.'}
            </p>
            <p className="text-[#6b5c52] dark:text-gray-400 leading-relaxed mb-8">
              Inspired by the finest coffee cultures from around the world and rooted in the vibrant spirit of South Africa, we create experiences that go beyond the ordinary.
            </p>
            <div className="flex gap-4">
              <Link
                href="/about"
                className="px-6 py-3 bg-[#1a0a00] dark:bg-[#c8a96e] text-[#c8a96e] dark:text-[#0d0700] rounded-lg font-semibold hover:bg-[#2d1a0d] dark:hover:bg-[#b8995e] transition-colors"
              >
                Our Story
              </Link>
              <Link
                href="/menu"
                className="px-6 py-3 border-2 border-[#1a0a00] dark:border-[#c8a96e] text-[#1a0a00] dark:text-[#c8a96e] rounded-lg font-semibold hover:bg-[#1a0a00]/5 dark:hover:bg-[#c8a96e]/10 transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-64 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80"
                    alt="Coffee brewing"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="h-40 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80"
                    alt="Coffee shop interior"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-40 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80"
                    alt="Barista at work"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="h-64 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80"
                    alt="Coffee beans"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#c8a96e]/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
