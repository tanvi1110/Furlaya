'use client'

import { Star, PawPrint } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  pet: string
  text: string
  rating: number
  image?: string
}

export function TestimonialCard({ name, pet, text, rating, image }: TestimonialCardProps) {
  return (
    <div className="rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <PawPrint className="w-3 h-3" />
            {pet}
          </p>
        </div>
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-foreground italic leading-relaxed flex-1 mb-4">
        "{text}"
      </blockquote>

      {/* Footer decoration */}
      <div className="text-4xl opacity-50">🐾</div>
    </div>
  )
}
