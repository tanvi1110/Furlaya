'use client'

import Link from 'next/link'
import { Mail, Instagram, Facebook, Twitter, PawPrint } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-secondary text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold">Pawfect Picks</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Everything your furry friends love, curated with care and passion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/shop"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop#toys"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Cat Toys
                </Link>
              </li>
              <li>
                <Link
                  href="/shop#beds"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Pet Beds
                </Link>
              </li>
              <li>
                <Link
                  href="/shop#grooming"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Grooming
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/pet-fun-zone"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Pet Fun Zone
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Join the Club</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Get tips, deals, and paw-some news!
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-sm rounded-full bg-background text-foreground border-border"
                  required
                />
              </div>
              <Button
                type="submit"
                variant="default"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold text-sm"
              >
                Subscribe
              </Button>
              {isSubscribed && (
                <p className="text-xs text-primary font-medium">
                  ✓ Thanks for joining! 🐾
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Pawfect Picks. All your pet needs in one place. 🐾
          </p>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
