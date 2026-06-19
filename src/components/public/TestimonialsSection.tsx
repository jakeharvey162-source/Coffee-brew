'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

interface Review {
  id: string
  author_name: string
  author_avatar: string | null
  rating: number
  content: string
  source: string
}

export default function TestimonialsSection({ testimonials }: { testimonials: Review[] }) {
  return (
    <section className="py-24 bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a0a00] dark:text-white font-serif">
            What Our Guests Say
          </h2>
          <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-[#e8ddd5] dark:border-white/10 relative"
            >
              <Quote className="w-8 h-8 text-[#c8a96e]/30 absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#c8a96e] text-[#c8a96e]" />
                ))}
              </div>
              <p className="text-[#6b5c52] dark:text-gray-300 leading-relaxed mb-6 text-sm">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#c8a96e]/20 flex items-center justify-center overflow-hidden">
                  {review.author_avatar ? (
                    <img src={review.author_avatar} alt={review.author_name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[#c8a96e] font-bold text-sm">
                      {review.author_name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[#1a0a00] dark:text-white font-semibold text-sm">{review.author_name}</p>
                  <p className="text-gray-400 text-xs capitalize">{review.source} Review</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
