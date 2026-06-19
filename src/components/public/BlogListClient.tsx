'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  featured_image: string | null
  created_at: string
  blog_categories: { name: string; slug: string } | null
}

interface BlogCategory {
  id: string
  name: string
  slug: string
}

export default function BlogListClient({ posts, categories }: { posts: BlogPost[]; categories: BlogCategory[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filtered = activeCategory === 'all' ? posts : posts.filter(p => p.blog_categories?.slug === activeCategory)

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Journal</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Stories & Insights</h1>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {categories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide">
            <button onClick={() => setActiveCategory('all')}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === 'all' ? 'bg-[#1a0a00] text-[#c8a96e]' : 'bg-white dark:bg-gray-900 text-gray-600 border border-[#e8ddd5] dark:border-gray-700'}`}>
              All Posts
            </button>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.slug)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat.slug ? 'bg-[#1a0a00] text-[#c8a96e]' : 'bg-white dark:bg-gray-900 text-gray-600 border border-[#e8ddd5] dark:border-gray-700'}`}>
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">No posts yet. Check back soon!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="h-56 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-gray-800 mb-5">
                    {post.featured_image ? (
                      <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#c8a96e]/20 to-[#1a0a00]/20 flex items-center justify-center">
                        <span className="text-4xl">☕</span>
                      </div>
                    )}
                  </div>
                  {post.blog_categories?.name && (
                    <span className="text-[#c8a96e] text-xs font-medium tracking-wider uppercase">{post.blog_categories.name}</span>
                  )}
                  <h2 className="text-[#1a0a00] dark:text-white font-bold text-xl mt-2 mb-3 group-hover:text-[#c8a96e] transition-colors line-clamp-2">{post.title}</h2>
                  {post.excerpt && <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {format(new Date(post.created_at), 'MMMM d, yyyy')}
                    </div>
                    <span className="text-[#c8a96e] text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read more <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
