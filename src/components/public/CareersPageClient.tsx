'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Briefcase } from 'lucide-react'

interface Job {
  id: string
  title: string
  department: string | null
  location: string | null
  type: string | null
  description: string | null
  requirements: string | null
  apply_url: string | null
  apply_email: string | null
}

export default function CareersPageClient({ jobs, settings }: { jobs: Job[]; settings: Record<string, string> }) {
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#c8a96e] text-sm font-medium tracking-[0.3em] uppercase mb-3">Join the Team</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Careers</h1>
          <p className="text-white/60 text-lg mt-4 max-w-xl mx-auto">
            Be part of something extraordinary. We&apos;re always looking for passionate people.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {jobs.length === 0 ? (
          <div className="text-center py-16">
            <Briefcase className="w-12 h-12 mx-auto mb-4 text-gray-300 dark:text-gray-700" />
            <h3 className="text-[#1a0a00] dark:text-white font-semibold text-lg mb-2">No Open Positions</h3>
            <p className="text-gray-500 mb-6">We don&apos;t have any open roles right now, but we&apos;d love to hear from you.</p>
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}?subject=Careers Enquiry`}
                className="px-8 py-3 bg-[#1a0a00] text-[#c8a96e] rounded-lg font-semibold hover:bg-[#2d1a0d] transition-colors">
                Send Your CV
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-[#e8ddd5] dark:border-gray-800 p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h2 className="text-[#1a0a00] dark:text-white font-bold text-xl">{job.title}</h2>
                    {job.department && <p className="text-[#c8a96e] text-sm mt-0.5">{job.department}</p>}
                  </div>
                  {(job.apply_url || job.apply_email) && (
                    <a
                      href={job.apply_url || `mailto:${job.apply_email}?subject=Application: ${job.title}`}
                      target={job.apply_url ? '_blank' : undefined}
                      rel={job.apply_url ? 'noopener noreferrer' : undefined}
                      className="flex-shrink-0 px-5 py-2 bg-[#1a0a00] text-[#c8a96e] rounded-lg text-sm font-semibold hover:bg-[#2d1a0d] transition-colors"
                    >
                      Apply Now
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-500">
                  {job.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#c8a96e]" />{job.location}</span>}
                  {job.type && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#c8a96e]" />{job.type}</span>}
                </div>
                {job.description && <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{job.description}</p>}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
