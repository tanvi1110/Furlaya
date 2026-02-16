'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PawPrint, Heart, Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-secondary to-background pt-12 pb-16 md:pt-20 md:pb-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-gentle-pulse" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-float" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Welcome to Pawfect Picks! 🐾</span>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Everything Your{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Little Paw Friend
                </span>{' '}
                Will Love
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0">
                Discover the cutest and most loved products for your furry companions. From toys to grooming, we've got it all!
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
              <Link href="/shop">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold px-8"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Shop Now
                </Button>
              </Link>
              <Link href="/pet-fun-zone">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary/5 rounded-full font-semibold px-8"
                >
                  <PawPrint className="w-5 h-5 mr-2" />
                  Fun Zone
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 text-sm pt-4 flex-wrap">
              <div>
                <p className="font-semibold text-foreground">10K+</p>
                <p className="text-muted-foreground">Happy Pets</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="font-semibold text-foreground">500+</p>
                <p className="text-muted-foreground">Products</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="font-semibold text-foreground">4.8★</p>
                <p className="text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative h-96 md:h-full min-h-96 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Floating shape background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl animate-float" />
              
              {/* Main illustration placeholder with cute cat emoji */}
              <div className="relative z-10 text-center space-y-4">
                <div className="text-9xl animate-bounce filter drop-shadow-lg">
                  🐱
                </div>
                <p className="text-xl font-semibold text-foreground">Ready to play?</p>
              </div>

              {/* Floating paws decoration */}
              <div className="absolute top-10 right-20 text-4xl animate-paw-bounce opacity-70">
                🐾
              </div>
              <div className="absolute bottom-20 left-10 text-5xl animate-paw-bounce opacity-60" style={{ animationDelay: '0.3s' }}>
                🐾
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
