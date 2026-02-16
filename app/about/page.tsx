import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Heart, Target, Sparkles, Users } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/15 via-secondary to-background pt-12 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Welcome to{' '}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Pawfect Picks
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're on a mission to make every pet parent's life easier and every furry friend's life happier. From toys to grooming essentials, we've got everything your beloved companions need.
                </p>
                <div className="flex gap-4 pt-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">50K+</p>
                    <p className="text-sm text-muted-foreground">Happy Customers</p>
                  </div>
                  <div className="w-px bg-border" />
                  <div>
                    <p className="text-2xl font-bold text-primary">1000+</p>
                    <p className="text-sm text-muted-foreground">Quality Products</p>
                  </div>
                  <div className="w-px bg-border" />
                  <div>
                    <p className="text-2xl font-bold text-primary">100K+</p>
                    <p className="text-sm text-muted-foreground">Pets Loved</p>
                  </div>
                </div>
              </div>

              {/* Right Illustration */}
              <div className="relative h-96 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-8xl animate-bounce filter drop-shadow-lg">
                    🐾
                  </div>
                  <p className="text-xl font-semibold text-foreground">
                    Built with Love for Every Pet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Our Story 📖
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                How it all started with a simple love for pets
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-secondary p-8 space-y-4">
                <div className="text-4xl">❤️</div>
                <h3 className="text-xl font-semibold text-foreground">Our Beginning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Pawfect Picks was born from our passion for pets and our frustration with finding quality products scattered across different websites. We dreamed of creating one destination where pet parents could find everything their furry friends need—all curated with care and love.
                </p>
              </div>

              <div className="rounded-2xl bg-secondary p-8 space-y-4">
                <div className="text-4xl">🎯</div>
                <h3 className="text-xl font-semibold text-foreground">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a world where every pet parent has access to quality products that make their lives easier and their pets happier. We believe that great pet care shouldn't require endless searching or compromise on quality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              <div className="text-center space-y-3">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Our Values 🌟
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  What drives us every single day
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: Heart,
                    title: 'Love for Pets',
                    description: 'Every decision we make is guided by our deep love and respect for animals. We only promote products we believe in and would use for our own pets.',
                  },
                  {
                    icon: Target,
                    title: 'Quality First',
                    description: 'We partner only with trusted brands and carefully vet every product. Your pet deserves the best, and we make sure they get it.',
                  },
                  {
                    icon: Users,
                    title: 'Community',
                    description: 'We believe in building a community of pet lovers who support each other. Your experience and feedback help us serve you better.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Innovation',
                    description: 'We continuously seek new ways to improve your shopping experience and introduce products that make pet care easier and more enjoyable.',
                  },
                ].map((value, index) => {
                  const Icon = value.icon
                  return (
                    <div
                      key={index}
                      className="rounded-2xl bg-card border border-border p-8 space-y-4 hover:shadow-md transition-shadow"
                    >
                      <Icon className="w-8 h-8 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Why Pet Parents Choose Us 🏆
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  emoji: '📦',
                  title: 'Curated Selection',
                  description: 'Handpicked products from trusted brands that we genuinely love.',
                },
                {
                  emoji: '⚡',
                  title: 'Fast Shipping',
                  description: 'Quick delivery so your pets get their favorites as soon as possible.',
                },
                {
                  emoji: '💰',
                  title: 'Best Prices',
                  description: 'Competitive pricing without compromising on quality.',
                },
                {
                  emoji: '🤝',
                  title: 'Expert Support',
                  description: 'Friendly team ready to help with product recommendations.',
                },
                {
                  emoji: '✅',
                  title: 'Quality Guarantee',
                  description: 'All products meet our high standards for safety and durability.',
                },
                {
                  emoji: '🎉',
                  title: 'Pet-Approved',
                  description: 'Products loved by real pets and proven by happy customers.',
                },
              ].map((reason, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border p-8 text-center space-y-3 hover:shadow-md transition-shadow"
                >
                  <div className="text-5xl">{reason.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-10">
              <div className="space-y-3">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Meet Our Team 👥
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  A passionate group of pet lovers dedicated to making your life better
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { role: '👩‍💼', name: 'Sarah', title: 'Founder & Cat Lover' },
                  { role: '👨‍💼', name: 'Mike', title: 'Product Manager & Dog Dad' },
                  { role: '👩‍💻', name: 'Emma', title: 'Community Manager & Pet Care Expert' },
                ].map((member, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-card border border-border p-8 text-center space-y-3"
                  >
                    <div className="text-7xl">{member.role}</div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{member.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/15 to-accent/15 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Spoil Your Pet?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our collection and find the perfect products for your furry friends
            </p>
            <a
              href="/shop"
              className="inline-block px-8 py-3 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Shop Now 🐾
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
