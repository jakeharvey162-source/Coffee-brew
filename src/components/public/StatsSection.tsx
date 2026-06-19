'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '100%', label: 'Ethically Sourced', description: 'Direct trade relationships' },
  { value: '15+', label: 'Brew Methods', description: 'Pour over, espresso & more' },
  { value: '5★', label: 'Average Rating', description: 'From our customers' },
  { value: '10+', label: 'Years of Passion', description: 'Crafting perfect cups' },
]

export default function StatsSection({ settings }: { settings: Record<string, string> }) {
  return (
    <section className="py-16 bg-[#1a0a00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-bold text-[#c8a96e] font-serif mb-2">{stat.value}</p>
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-gray-500 text-xs">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
