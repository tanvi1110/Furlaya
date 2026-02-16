import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { FeaturedCarousel } from '@/components/featured-carousel'
import { ProductCard } from '@/components/product-card'
import { TestimonialCard } from '@/components/testimonial-card'
import { NewsletterSignup } from '@/components/newsletter-signup'

const featuredBanners = [
  {
    id: '1',
    title: 'Cat Toys Collection',
    description: 'Interactive toys to keep your feline friends entertained for hours',
    color: 'bg-gradient-to-r from-primary to-primary/80',
    emoji: '🧶',
    link: '#',
  },
  {
    id: '2',
    title: 'Cozy Pet Beds',
    description: 'Comfortable sleeping spaces your pets will love',
    color: 'bg-gradient-to-r from-accent to-accent/80',
    emoji: '🛏️',
    link: '#',
  },
  {
    id: '3',
    title: 'Grooming Essentials',
    description: 'Keep your pet looking and feeling their best',
    color: 'bg-gradient-to-r from-secondary to-secondary/80',
    emoji: '✨',
    link: '#',
  },
]

const trendingProducts = [
  {
    id: '1',
    name: 'Interactive Feather Wand Toy',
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
    image: 'https://images.unsplash.com/photo-1576998508663-fc18eb883fdf?w=500&h=500&fit=crop',
    caption: 'Stylish and non-slip feeding stations',
    rating: 5,
    reviews: 876,
    link: '#',
    price: '$22.99',
  },
]

const testimonials = [
  {
    name: 'Sarah M.',
    pet: 'Whiskers (Cat)',
    text: 'The products here are absolutely amazing! My cat loves every single toy. Great quality and fast shipping!',
    rating: 5,
  },
  {
    name: 'James D.',
    pet: 'Max (Dog)',
    text: 'Found everything I needed in one place. The customer service is paw-some and the prices are fair.',
    rating: 5,
  },
  {
    name: 'Emma R.',
    pet: 'Luna (Cat)',
    text: 'Best pet products online! The selection is incredible and my pets absolutely adore their new toys and beds.',
    rating: 5,
  },
  {
    name: 'David L.',
    pet: 'Buddy (Dog)',
    text: 'Highly recommend! The quality is top-notch and the website is so easy to navigate. 10/10!',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Featured Carousel */}
        <FeaturedCarousel items={featuredBanners} />

        {/* Trending Products Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="space-y-10">
            {/* Section Header */}
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Trending Pet Picks 🌟
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover the most loved products by pet parents just like you
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {/* View All CTA */}
            <div className="text-center pt-6">
              <a
                href="/shop"
                className="inline-block px-8 py-3 rounded-full font-semibold bg-secondary text-foreground hover:bg-muted transition-colors duration-200"
              >
                View All Products →
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              {/* Section Header */}
              <div className="text-center space-y-3">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Loved by Pet Parents ❤️
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  See what happy customers are saying about us
                </p>
              </div>

              {/* Testimonials Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard
                    key={index}
                    {...testimonial}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <NewsletterSignup />

        {/* Why Choose Us Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="space-y-10">
            {/* Section Header */}
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Why Choose Pawfect Picks?
              </h2>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🐾',
                  title: 'Pet-Approved Quality',
                  description: 'Every product is tested and loved by real pets and their owners',
                },
                {
                  icon: '⚡',
                  title: 'Fast & Easy Delivery',
                  description: 'Quick shipping and hassle-free returns to keep your pet happy',
                },
                {
                  icon: '💝',
                  title: 'Expert Curated',
                  description: 'Hand-picked selection from trusted brands and vendors',
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-card border border-border p-8 text-center hover:shadow-md transition-shadow duration-300"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
