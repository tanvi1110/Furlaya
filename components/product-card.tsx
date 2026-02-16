'use client'

import Image from 'next/image'
import { Star, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface ProductCardProps {
  id: string
  name: string
  image: string
  caption: string
  rating: number
  reviews: number
  link: string
  price?: string
  badge?: string
}

export function ProductCard({
  id,
  name,
  image,
  caption,
  rating,
  reviews,
  link,
  price,
  badge,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating)
                ? 'fill-primary text-primary'
                : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      key={id}
      className="group relative rounded-3xl bg-card overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
          {badge}
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-64 bg-muted overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        {/* Overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/10 transition-opacity duration-300" />
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title */}
        <h3 className="font-semibold text-foreground line-clamp-2 leading-snug">
          {name}
        </h3>

        {/* Caption */}
        <p className="text-sm text-muted-foreground line-clamp-2 italic">
          {caption}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 flex-wrap">
          {renderStars(rating)}
          <span className="text-xs text-muted-foreground font-medium">
            ({reviews} reviews)
          </span>
        </div>

        {/* Price */}
        {price && (
          <div className="text-sm font-semibold text-primary">
            {price}
          </div>
        )}

        {/* CTA Button */}
        <Button
          asChild
          className={`w-full rounded-full font-semibold transition-all duration-300 ${
            isHovered
              ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
              : 'bg-secondary text-foreground hover:bg-muted'
          }`}
        >
          <a href={link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Details
          </a>
        </Button>
      </div>

      {/* Floating animation on hover */}
      {isHovered && (
        <style>{`
          ${`div[key="${id}"]`} {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      )}
    </div>
  )
}
