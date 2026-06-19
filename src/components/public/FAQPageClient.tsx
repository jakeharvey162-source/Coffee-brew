'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
  category: string | null
}

export default function FAQPageClient({ faqs, settings }: { faqs: FAQ[]; settings: Record<string, string> }) {
  const [openId, setOpenId] = useState<string | null>(null)

  const categories = [...new Set(faqs.map(f => f.category || 'General'))]

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Help Center</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Frequently Asked Questions</h1>
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {faqs.length === 0 ? (
          <p className="text-center text-gray-400 py-16">No FAQs available yet.</p>
        ) : (
          categories.map(category => (
            <div key={category} className="mb-10">
              <h2 className="text-lg font-bold text-[#c8a96e] mb-4 uppercase tracking-wider text-sm">{category}</h2>
              <div className="space-y-3">
                {faqs.filter(f => (f.category || 'General') === category).map(faq => (
                  <motion.div
                    key={faq.id}
                    className="bg-white dark:bg-gray-900 rounded-xl border border-[#e8ddd5] dark:border-gray-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left"
                    >
                      <span className="text-[#1a0a00] dark:text-white font-medium pr-4">{faq.question}</span>
                      <ChevronDown className={`w-5 h-5 text-[#c8a96e] flex-shrink-0 transition-transform ${openId === faq.id ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openId === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-[#e8ddd5] dark:border-gray-800 pt-4">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
