'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Search, Coffee, FileText } from 'lucide-react'
import Link from 'next/link'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number | null
  image_url: string | null
}

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  featured_image: string | null
}

export default function SearchPageClient({ query, menuItems, blogPosts }: { query: string; menuItems: MenuItem[]; blogPosts: BlogPost[] }) {
  const [search, setSearch] = useState(query)
  const router = useRouter()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (search.trim()) router.push(`/search?q=${encodeURIComponent(search.trim())}`)
  }

  const totalResults = menuItems.length + blogPosts.length

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-16">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white font-serif mb-6 text-center">Search</h1>
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search menu, blog posts, events..."
              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#c8a96e]/60 text-lg"
              autoFocus
            />
          </form>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {query && (
          <p className="text-gray-500 mb-8">
            {totalResults === 0 ? `No results for "${query}"` : `${totalResults} result${totalResults !== 1 ? 's' : ''} for "${query}"`}
          </p>
        )}

        {menuItems.length > 0 && (
          <section className="mb-10">
            <h2 className="text-[#1a0a00] dark:text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-[#c8a96e]" /> Menu Items
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {menuItems.map((item, i) => (
                <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link href="/menu" className="flex gap-3 bg-white dark:bg-gray-900 rounded-xl p-4 border border-[#e8ddd5] dark:border-gray-800 hover:border-[#c8a96e]/40 transition-colors">
                    {item.image_url && (
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="text-[#1a0a00] dark:text-white font-semibold text-sm">{item.name}</p>
                      {item.description && <p className="text-gray-500 text-xs line-clamp-1 mt-0.5">{item.description}</p>}
                      {item.price && <p className="text-[#c8a96e] text-sm font-medium mt-1">R{item.price.toFixed(2)}</p>}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {blogPosts.length > 0 && (
          <section>
            <h2 className="text-[#1a0a00] dark:text-white font-bold text-lg mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#c8a96e]" /> Blog Posts
            </h2>
            <div className="space-y-3">
              {blogPosts.map((post, i) => (
                <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link href={`/blog/${post.slug}`} className="flex gap-4 bg-white dark:bg-gray-900 rounded-xl p-4 border border-[#e8ddd5] dark:border-gray-800 hover:border-[#c8a96e]/40 transition-colors">
                    {post.featured_image && (
                      <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="text-[#1a0a00] dark:text-white font-semibold">{post.title}</p>
                      {post.excerpt && <p className="text-gray-500 text-sm line-clamp-1 mt-1">{post.excerpt}</p>}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {query && totalResults === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto mb-4 text-gray-300 dark:text-gray-700" />
            <p className="text-gray-500">Try different keywords or browse our <Link href="/menu" className="text-[#c8a96e] hover:underline">menu</Link> or <Link href="/blog" className="text-[#c8a96e] hover:underline">blog</Link>.</p>
          </div>
        )}
      </div>
    </div>
  )
}
