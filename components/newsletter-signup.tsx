'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Check } from 'lucide-react'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    setIsSubscribed(true)
    setEmail('')
    setIsLoading(false)

    // Reset after 4 seconds
    setTimeout(() => {
      setIsSubscribed(false)
    }, 4000)
  }

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-gradient-to-r from-primary/15 to-accent/15 py-16 md:py-20"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6">
          {/* Heading */}
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 text-primary">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Join the Paw Club 🐾
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              Get exclusive tips, sneak peeks of new products, and special deals delivered to your inbox. Your furry friend will thank you!
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3 mt-8">
            {!isSubscribed ? (
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-full px-6 py-3 bg-background text-foreground border-border placeholder:text-muted-foreground flex-1"
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold px-8 whitespace-nowrap"
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
                </Button>
              </div>
            ) : (
              <div className="bg-primary/10 border border-primary rounded-full px-6 py-4 flex items-center justify-center gap-2 text-primary font-semibold animate-in fade-in">
                <Check className="w-5 h-5" />
                Welcome to the Paw Club! Check your email to confirm 🎉
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </form>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground pt-4 flex-wrap">
            <div className="flex items-center gap-1">
              <span>✨</span>
              <span>No spam</span>
            </div>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1">
              <span>🐾</span>
              <span>Pet-approved</span>
            </div>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1">
              <span>❤️</span>
              <span>Paw-some deals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
