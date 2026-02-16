'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import { Paw, RefreshCw } from 'lucide-react'

const catFacts = [
  'Cats spend 70% of their lives sleeping or in a rest-active state.',
  'A cat\'s hearing is the strongest of all mammals. They can hear sounds up to 64,000 Hz.',
  'Cats have a specialized collarbone that allows them to squeeze through tight spaces.',
  'A cat\'s sense of smell is 14 times stronger than humans.',
  'Cats have over 20 vocalizations to communicate with humans.',
  'The Turkish Van is one of the few cat breeds that actually enjoys swimming.',
  'A cat\'s purr vibrates at the same frequency that promotes bone healing.',
  'Cats can rotate their ears 180 degrees independently.',
  'A group of cats is called a clowder.',
  'Cats walk like camels and giraffes - both left and right legs move together.',
]

const petTips = [
  'Regular play sessions help prevent obesity and behavioral issues in pets.',
  'Always provide fresh, clean water for your pet - hydration is key!',
  'Groom your pet regularly to maintain healthy skin and coat.',
  'Keep your pet\'s nails trimmed to prevent discomfort and damage.',
  'A balanced diet is essential for your pet\'s health and longevity.',
  'Regular veterinary checkups can catch health issues early.',
  'Provide hiding spots or safe spaces for anxious pets.',
  'Enrichment activities keep your pet\'s mind sharp and engaged.',
  'Establish a consistent routine to help your pet feel secure.',
  'Socialize your pet early to prevent behavioral problems.',
]

export default function PetFunZone() {
  const [currentFactIndex, setCurrentFactIndex] = useState(0)
  const [currentTipIndex, setCurrentTipIndex] = useState(0)
  const [pawCount, setPawCount] = useState(0)
  const [showReward, setShowReward] = useState(false)

  const handlePawClick = () => {
    setPawCount(prev => prev + 1)
    setShowReward(true)
    setTimeout(() => setShowReward(false), 1000)
  }

  const nextFact = () => {
    setCurrentFactIndex((prev) => (prev + 1) % catFacts.length)
  }

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % petTips.length)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 via-secondary to-background pt-12 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Pet Fun Zone
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore fun facts, helpful tips, and interactive games for you and your furry friends!
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Cat Facts */}
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <span className="text-3xl">🐱</span>
                  Amazing Cat Facts
                </h2>
                <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border p-8 space-y-4">
                  <p className="text-lg text-foreground leading-relaxed italic">
                    "{catFacts[currentFactIndex]}"
                  </p>
                  <button
                    onClick={nextFact}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Next Fact
                  </button>
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Fact {currentFactIndex + 1} of {catFacts.length}
                </p>
              </section>

              {/* Pet Tips */}
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <span className="text-3xl">💡</span>
                  Pet Tip of the Day
                </h2>
                <div className="rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 border border-border p-8 space-y-4">
                  <p className="text-lg text-foreground leading-relaxed">
                    <span className="font-semibold text-primary">Tip:</span> {petTips[currentTipIndex]}
                  </p>
                  <button
                    onClick={nextTip}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    New Tip
                  </button>
                </div>
              </section>
            </div>

            {/* Right Column - Interactive Paw Clicker */}
            <div className="space-y-8">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <span className="text-3xl">🎮</span>
                  Click the Paw!
                </h2>
                <div className="rounded-2xl bg-gradient-to-br from-accent/30 to-primary/30 border border-border p-8 min-h-96 flex flex-col items-center justify-center space-y-8">
                  {/* Large Clickable Paw */}
                  <button
                    onClick={handlePawClick}
                    className="relative w-32 h-32 hover:scale-110 transition-transform duration-200 active:scale-95"
                  >
                    <div className="text-9xl animate-bounce cursor-pointer select-none">
                      🐾
                    </div>
                  </button>

                  {/* Floating particles on click */}
                  {showReward && (
                    <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
                      <div className="text-4xl animate-float">✨</div>
                    </div>
                  )}

                  {/* Counter */}
                  <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">Paws Clicked</p>
                    <p className="text-5xl font-bold text-primary">{pawCount}</p>
                  </div>

                  {/* Achievement Messages */}
                  {pawCount > 0 && (
                    <div className="text-center space-y-2 pt-4">
                      {pawCount < 10 && (
                        <p className="text-sm text-muted-foreground">
                          Keep going! You're doing great! 🎯
                        </p>
                      )}
                      {pawCount >= 10 && pawCount < 25 && (
                        <p className="text-sm font-semibold text-primary">
                          Nice! You're a paw-clicking champion! 🏆
                        </p>
                      )}
                      {pawCount >= 25 && pawCount < 50 && (
                        <p className="text-sm font-semibold text-primary">
                          Amazing! The cats are impressed! 😺
                        </p>
                      )}
                      {pawCount >= 50 && (
                        <p className="text-sm font-semibold text-primary">
                          You're a PET MASTER! 👑✨
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => setPawCount(0)}
                    className="text-sm px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                  >
                    Reset Counter
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Fun Activities Section */}
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-10">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-3">
                  More Fun Activities 🎪
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Coming soon: Pet personality quiz, interactive games, and more!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: '🧩',
                    title: 'Pet Personality Quiz',
                    description: 'Discover what kind of pet matches your personality',
                  },
                  {
                    icon: '🎨',
                    title: 'Create Pet Avatar',
                    description: 'Design a cute digital version of your furry friend',
                  },
                  {
                    icon: '🏅',
                    title: 'Pet Challenges',
                    description: 'Take on challenges and earn badges',
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-card border border-border p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="text-5xl mb-4">{activity.icon}</div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/15 to-accent/15 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              Share the Fun! 📢
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Know a pet parent who would love this? Share your favorite facts and tips with them!
            </p>
            <a
              href="/"
              className="inline-block px-8 py-3 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
