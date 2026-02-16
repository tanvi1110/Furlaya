'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { useState } from 'react'

const categories = [
  { id: 'all', label: 'All Products', emoji: '🐾' },
  { id: 'toys', label: 'Cat Toys', emoji: '🧶' },
  { id: 'beds', label: 'Pet Beds', emoji: '🛏️' },
  { id: 'grooming', label: 'Grooming', emoji: '✨' },
  { id: 'food', label: 'Food & Treats', emoji: '🍖' },
  { id: 'accessories', label: 'Accessories', emoji: '👑' },
]

const allProducts = [
  {
    id: '1',
    name: 'Interactive Feather Wand Toy',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1557521552-17105176677c?w=500&h=500&fit=crop',
    caption: 'Endless entertainment for playful paws',
    rating: 5,
    reviews: 2143,
    link: '#',
    price: '$12.99',
    badge: 'Best Seller',
  },
  {
    id: '2',
    name: 'Memory Foam Pet Bed',
    category: 'beds',
    image: 'https://images.unsplash.com/photo-1570129477492-45ac003000c0?w=500&h=500&fit=crop',
    caption: 'Cloud-like comfort for better sleep',
    rating: 5,
    reviews: 1856,
    link: '#',
    price: '$39.99',
    badge: 'Popular',
  },
  {
    id: '3',
    name: 'Grooming Brush Kit',
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop',
    caption: 'Professional-grade tools for home care',
    rating: 4,
    reviews: 945,
    link: '#',
    price: '$24.99',
  },
  {
    id: '4',
    name: 'Catnip Mice Toy Set',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1518217305874-3d15f98e4f94?w=500&h=500&fit=crop',
    caption: 'Irresistible little friends for playtime',
    rating: 5,
    reviews: 3204,
    link: '#',
    price: '$8.99',
    badge: 'Top Rated',
  },
  {
    id: '5',
    name: 'Automatic Ball Launcher',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500&h=500&fit=crop',
    caption: 'Keep them active and entertained',
    rating: 4,
    reviews: 1234,
    link: '#',
    price: '$34.99',
  },
  {
    id: '6',
    name: 'Premium Food & Water Bowls',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1576998508663-fc18eb883fdf?w=500&h=500&fit=crop',
    caption: 'Stylish and non-slip feeding stations',
    rating: 5,
    reviews: 876,
    link: '#',
    price: '$22.99',
  },
  {
    id: '7',
    name: 'Heated Pet Bed Pad',
    category: 'beds',
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd33bfd?w=500&h=500&fit=crop',
    caption: 'Warm comfort during cold nights',
    rating: 5,
    reviews: 542,
    link: '#',
    price: '$28.99',
  },
  {
    id: '8',
    name: 'Dental Chew Sticks',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=500&h=500&fit=crop',
    caption: 'Healthy treats for strong teeth',
    rating: 4,
    reviews: 689,
    link: '#',
    price: '$15.99',
  },
  {
    id: '9',
    name: 'Laser Pointer Toy',
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1453227427063-bf1b1707b85d?w=500&h=500&fit=crop',
    caption: 'Hours of fun and exercise',
    rating: 5,
    reviews: 1567,
    link: '#',
    price: '$9.99',
  },
  {
    id: '10',
    name: 'Cat Collar with Bell',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1611003228941-98852ba62227?w=500&h=500&fit=crop',
    caption: 'Cute and safe for your feline',
    rating: 4,
    reviews: 723,
    link: '#',
    price: '$7.99',
  },
  {
    id: '11',
    name: 'Premium Pet Food',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4d4b3f4?w=500&h=500&fit=crop',
    caption: 'Nutritious meal for healthy pets',
    rating: 5,
    reviews: 1204,
    link: '#',
    price: '$32.99',
  },
  {
    id: '12',
    name: 'Pet Nail Clippers',
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1576998508663-fc18eb883fdf?w=500&h=500&fit=crop',
    caption: 'Safe and easy nail trimming',
    rating: 4,
    reviews: 445,
    link: '#',
    price: '$12.99',
  },
]

export default function ShopPage() {
  // Client component needed for filtering - using data-driven approach
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 to-transparent pt-12 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Shop Pet Picks
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Browse our curated collection of the best pet products from trusted brands
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="bg-background border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto gap-2 py-4 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 border border-border hover:border-primary hover:bg-primary/10 text-foreground"
                >
                  <span>{cat.emoji}</span>
                  <span className="font-medium">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Subscription CTA */}
        <section className="bg-gradient-to-r from-primary/15 to-accent/15 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              Get New Arrivals & Exclusive Deals
            </h2>
            <p className="text-muted-foreground text-lg">
              Subscribe to our newsletter to never miss out on paw-some products
            </p>
            <a
              href="#newsletter"
              className="inline-block px-8 py-3 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Join Club 🐾
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
