import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Playfair_Display, Montserrat, Cormorant_Garamond } from 'next/font/google'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cormorant',
  weight: ['300', '400', '500'],
})

const elegantSeason = localFont({
  src: [
    { path: '../../public/fonts/ElegantSeasonSerif.woff2' },
    { path: '../../public/fonts/ElegantSeasonSerif.woff' },
  ],
  variable: '--font-elegant-season',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f3ee',
}

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://goldiegrace.com'
  ),
  title: 'Goldie Grace | Refined Beauty for the Modern Woman',
  description:
    'Elevate your beauty routine with personalized, one-on-one video consultations with professional makeup artists. Private makeup lessons from the comfort of your own vanity.',
  keywords: [
    'makeup consultation',
    'beauty lessons',
    'private makeup artist',
    'virtual beauty',
    'makeup tutorial',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Goldie Grace',
    title: 'Goldie Grace | Refined Beauty for the Modern Woman',
    description:
      'Elevate your beauty routine with personalized, one-on-one video consultations with professional makeup artists.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/goldie-grace-logo-gold-icon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} ${cormorant.variable} ${elegantSeason.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <ScrollProgressBar />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
