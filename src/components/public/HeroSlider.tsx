'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'

interface Slide {
  id: string
  title?: string | null
  subtitle?: string | null
  description?: string | null
  media_type?: string | null
  media_url?: string | null
  media_thumbnail?: string | null
  overlay_color?: string | null
  cta_primary_label?: string | null
  cta_primary_url?: string | null
  cta_secondary_label?: string | null
  cta_secondary_url?: string | null
  text_align?: string | null
  animation?: string | null
  autoplay?: boolean | null
  loop?: boolean | null
  muted?: boolean | null
}

interface HeroSliderProps {
  slides: Slide[]
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(prev => (prev + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent(prev => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isPlaying, next, slides.length])

  if (!slides.length) return null

  const slide = slides[current]
  const textAlign = slide.text_align || 'center'
  const alignClass = textAlign === 'left' ? 'items-start text-left' : textAlign === 'right' ? 'items-end text-right' : 'items-center text-center'
  const overlayColor = slide.overlay_color || 'rgba(0,0,0,0.45)'

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Slides */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Background */}
          {slide.media_type === 'video' && slide.media_url ? (
            <video
              src={slide.media_url}
              autoPlay
              loop={slide.loop ?? true}
              muted={slide.muted ?? true}
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              poster={slide.media_thumbnail || undefined}
            />
          ) : slide.media_url ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.media_url})` }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a00] to-[#6b3a2a]" />
          )}

          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: overlayColor }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 ${alignClass}`}>
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${slide.id}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {slide.subtitle && (
                <p className="text-[#c8a96e] text-sm sm:text-base font-medium tracking-[0.3em] uppercase mb-4">
                  {slide.subtitle}
                </p>
              )}
              {slide.title && (
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-serif leading-tight mb-6">
                  {slide.title}
                </h1>
              )}
              {slide.description && (
                <p className="text-white/80 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed">
                  {slide.description}
                </p>
              )}
              <div className={`flex flex-wrap gap-4 ${textAlign === 'center' ? 'justify-center' : textAlign === 'right' ? 'justify-end' : 'justify-start'}`}>
                {slide.cta_primary_label && slide.cta_primary_url && (
                  <Link
                    href={slide.cta_primary_url}
                    className="px-8 py-4 bg-[#c8a96e] text-[#0d0700] font-bold rounded-lg hover:bg-[#b8995e] transition-all transform hover:scale-105 text-sm sm:text-base"
                  >
                    {slide.cta_primary_label}
                  </Link>
                )}
                {slide.cta_secondary_label && slide.cta_secondary_url && (
                  <Link
                    href={slide.cta_secondary_url}
                    className="px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white transition-all text-sm sm:text-base"
                  >
                    {slide.cta_secondary_label}
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      {slides.length > 1 && (
        <>
          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/50 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/50 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-2 bg-[#c8a96e]'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute bottom-6 right-8 z-20 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </>
      )}

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-8 z-20 hidden md:flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        <span className="text-white/50 text-xs tracking-widest uppercase rotate-90 origin-center translate-y-4">Scroll</span>
      </div>
    </section>
  )
}
