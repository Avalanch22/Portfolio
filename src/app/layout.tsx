import type { Metadata } from 'next'
import { Inter, Syncopate } from 'next/font/google'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import RouteWarmup from '@/components/RouteWarmup'
import RouteTransitionCurtain from '@/components/ui/route-transition-curtain'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const syncopate = Syncopate({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-syncopate',
})

export const metadata: Metadata = {
  title: 'Bishal Das | Portfolio',
  description: 'Software Engineer & Creative Developer Portfolio',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${syncopate.variable}`}>
        <RouteWarmup />
        <RouteTransitionCurtain />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
