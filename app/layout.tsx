import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pawfect Picks - Everything Your Pet Deserves',
  description: 'Discover the cutest and most loved pet products for your furry friends. Browse toys, beds, grooming tools, and more!',
  generator: 'v0.app',
  openGraph: {
    title: 'Pawfect Picks - Pet Products for Cats and Small Pets',
    description: 'Find everything your pet needs with our curated selection of cute and quality products.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
