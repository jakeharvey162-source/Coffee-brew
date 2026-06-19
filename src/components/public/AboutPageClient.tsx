'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string | null
  image_url: string | null
}

export default function AboutPageClient({ settings, team }: { settings: Record<string, string>; team: TeamMember[] }) {
  const siteName = settings.site_name || 'Coffee Brew'
  const aboutTitle = settings.about_title || `The Story of ${siteName}`
  const aboutContent = settings.about_content || `We believe great coffee is more than a beverage — it's a ritual, a connection, a moment of pure pleasure. Founded with a passion for exceptional quality and an unwavering commitment to craft, ${siteName} has been serving South Africa's most discerning coffee lovers since our founding.`
  const aboutImage = settings.about_image_url || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80'

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <img src={aboutImage} alt="About" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1a0a00]/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Our Story</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-serif">{aboutTitle}</h1>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          <p className="text-xl text-[#6b5c52] dark:text-gray-300 leading-relaxed">{aboutContent}</p>
        </motion.div>

        {settings.about_mission && (
          <motion.blockquote
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-[#c8a96e] pl-6 my-12"
          >
            <p className="text-2xl font-serif text-[#1a0a00] dark:text-white italic">&ldquo;{settings.about_mission}&rdquo;</p>
          </motion.blockquote>
        )}

        <div className="mt-10">
          <Link
            href="/story"
            className="inline-flex items-center gap-2 text-[#c8a96e] font-semibold hover:gap-3 transition-all"
          >
            Read Our Full Story <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Team */}
      {team.length > 0 && (
        <section className="py-20 bg-white dark:bg-[#0d0700]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">The People</p>
              <h2 className="text-4xl font-bold text-[#1a0a00] dark:text-white font-serif">Meet Our Team</h2>
              <div className="w-16 h-0.5 bg-[#c8a96e] mx-auto mt-4" />
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="text-center"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-3 bg-[#f5ede6] dark:bg-gray-800">
                    {member.image_url ? (
                      <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-[#c8a96e]">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h3 className="text-[#1a0a00] dark:text-white font-semibold">{member.name}</h3>
                  <p className="text-[#c8a96e] text-sm">{member.role}</p>
                  {member.bio && <p className="text-gray-500 text-xs mt-2 line-clamp-2">{member.bio}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
