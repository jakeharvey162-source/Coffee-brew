'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface Ad {
  id: string
  title: string
  content: string | null
  media_url: string | null
  cta_label: string | null
  cta_url: string | null
  ad_type: string
  position: string
  background_color: string | null
  text_color: string | null
}

export default function AdsManager({ ads }: { ads: Ad[] }) {
  const [dismissedAds, setDismissedAds] = useState<Set<string>>(new Set())
  const [shownAds, setShownAds] = useState<Set<string>>(new Set())

  const bannerAds = ads.filter(a => a.ad_type === 'banner' && a.position === 'top' && !dismissedAds.has(a.id))
  const popupAds = ads.filter(a => a.ad_type === 'popup' && !dismissedAds.has(a.id) && !shownAds.has(a.id))
  const floatingAds = ads.filter(a => a.ad_type === 'floating' && !dismissedAds.has(a.id))

  useEffect(() => {
    if (popupAds.length > 0) {
      const timer = setTimeout(() => {
        setShownAds(prev => new Set([...prev, popupAds[0].id]))
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  const activePopup = popupAds.find(a => shownAds.has(a.id))

  async function trackClick(adId: string) {
    await fetch(`/api/ads/${adId}/click`, { method: 'POST' }).catch(() => {})
  }

  return (
    <>
      {/* Top Banner Ads */}
      {bannerAds.slice(0, 1).map(ad => (
        <div
          key={ad.id}
          className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-4 px-4 py-2.5 text-sm"
          style={{
            backgroundColor: ad.background_color || '#c8a96e',
            color: ad.text_color || '#0d0700',
          }}
        >
          <span className="font-medium">{ad.title}</span>
          {ad.content && <span className="hidden sm:inline opacity-80">{ad.content}</span>}
          {ad.cta_label && ad.cta_url && (
            <a
              href={ad.cta_url}
              onClick={() => trackClick(ad.id)}
              className="px-3 py-1 rounded-full bg-black/10 hover:bg-black/20 font-semibold text-xs transition-colors"
            >
              {ad.cta_label}
            </a>
          )}
          <button
            onClick={() => setDismissedAds(prev => new Set([...prev, ad.id]))}
            className="ml-auto opacity-60 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      {/* Popup Ad */}
      <AnimatePresence>
        {activePopup && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              {activePopup.media_url && (
                <div className="h-48 overflow-hidden">
                  <img src={activePopup.media_url} alt={activePopup.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-[#1a0a00] dark:text-white font-bold text-xl mb-2">{activePopup.title}</h3>
                {activePopup.content && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{activePopup.content}</p>
                )}
                <div className="flex gap-3">
                  {activePopup.cta_label && activePopup.cta_url && (
                    <a
                      href={activePopup.cta_url}
                      onClick={() => trackClick(activePopup.id)}
                      className="flex-1 text-center py-3 bg-[#1a0a00] text-[#c8a96e] rounded-lg font-semibold hover:bg-[#2d1a0d] transition-colors"
                    >
                      {activePopup.cta_label}
                    </a>
                  )}
                  <button
                    onClick={() => setDismissedAds(prev => new Set([...prev, activePopup.id]))}
                    className="px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Ads */}
      {floatingAds.slice(0, 1).map(ad => (
        <motion.div
          key={ad.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed bottom-24 left-6 z-40 max-w-xs"
        >
          <div
            className="rounded-xl shadow-xl p-4 border"
            style={{
              backgroundColor: ad.background_color || '#1a0a00',
              color: ad.text_color || '#c8a96e',
              borderColor: `${ad.text_color || '#c8a96e'}30`,
            }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="font-semibold text-sm">{ad.title}</p>
              <button
                onClick={() => setDismissedAds(prev => new Set([...prev, ad.id]))}
                className="opacity-60 hover:opacity-100 flex-shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {ad.content && <p className="text-xs opacity-80 mb-3">{ad.content}</p>}
            {ad.cta_label && ad.cta_url && (
              <a
                href={ad.cta_url}
                onClick={() => trackClick(ad.id)}
                className="block text-center py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
              >
                {ad.cta_label}
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </>
  )
}
