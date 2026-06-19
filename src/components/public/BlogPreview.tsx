'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { format } from 'date-fns'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  featured_image: string | null
  created_at: string
  blog_categories?: { name: string } | null
}

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null

  return (
    <section className="py-24 bg-white dark:bg-[#0d0700]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Journal</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif">
              Stories & Insights
            </h2>
            <div className="w-16 h-0.5 bg-[#c8a96e] mt-4" />
          </div>
          <Link
            href="/blog"
            className="hidden md:flex items-center gap-2 text-[#c8a96e] font-medium hover:gap-3 transition-all"
          >
            All Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="h-56 rounded-2xl overflow-hidden bg-[#f5ede6] dark:bg-white/5 mb-5">
                  {post.featured_image ? (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#c8a96e]/20 to-[#1a0a00]/20" />
                  )}
                </div>
                <div>
                  {post.blog_categories?.name && (
                    <span className="text-[#c8a96e] text-xs font-medium tracking-wider uppercase">
                      {post.blog_categories.name}
                    </span>
                  )}
                  <h3 className="text-[#1a0a00] dark:text-white font-bold text-xl mt-2 mb-3 group-hover:text-[#c8a96e] dark:group-hover:text-[#c8a96e] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-[#6b5c52] dark:text-gray-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  )}
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Calendar className="w-3.5 h-3.5" />
                    {format(new Date(post.created_at), 'MMMM d, yyyy')}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#c8a96e] font-medium">
            View All Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
