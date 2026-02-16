'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BannerItem {
  id: string
  title: string
  description: string
  color: string
  emoji: string
  link: string
}

interface FeaturedCarouselProps {
  items: BannerItem[]
}

export function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlay, items.length])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length)
    setIsAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length)
    setIsAutoPlay(false)
  }

  const goToIndex = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  const currentBanner = items[currentIndex]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="relative rounded-3xl overflow-hidden">
        {/* Carousel Container */}
        <div className="relative h-64 md:h-80 group">
          {/* Banner Display */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${currentBanner.color}`}
          >
            <div className="h-full flex items-center justify-between p-8 md:p-12">
              {/* Left Content */}
              <div className="flex-1 space-y-3">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Featured
                </p>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                  {currentBanner.title}
                </h3>
                <p className="text-foreground/80 max-w-sm">{currentBanner.description}</p>
                <Button
                  asChild
                  className="mt-4 bg-foreground hover:bg-foreground/90 text-white rounded-full font-semibold"
                >
                  <a href={currentBanner.link} target="_blank" rel="noopener noreferrer">
                    Shop Now →
                  </a>
                </Button>
              </div>

              {/* Right Emoji */}
              <div className="hidden md:flex items-center justify-center text-9xl opacity-80 animate-bounce">
                {currentBanner.emoji}
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Previous banner"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Next banner"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 py-4 px-4 bg-background">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary w-8'
                  : 'bg-muted hover:bg-muted-foreground/50 w-2'
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
