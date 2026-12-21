import type { Metadata } from 'next'
import { Inter, Syncopate } from 'next/font/google'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import RouteWarmup from '@/components/RouteWarmup'
import PauseOffscreen from '@/components/ui/pause-offscreen'
import RouteTransitionCurtain, { type TransitionDestination } from '@/components/ui/route-transition-curtain'
import { ALL_PROJECTS, projectPath } from '@/lib/projects-data'
import './globals.css'

const WARMUP_ROUTES = ['/', ...ALL_PROJECTS.map((p) => projectPath(p.slug))]
const WARMUP_IMAGES = ALL_PROJECTS.map((p) => p.heroImage)

const pad = (n: number) => String(n).padStart(2, '0')
const TRANSITION_DESTINATIONS: Record<string, TransitionDestination> = {
  '/': { eyebrow: 'Back to', title: 'Portfolio', accent: '#3b82f6' },
  ...Object.fromEntries(
    ALL_PROJECTS.map((p, i) => [
      projectPath(p.slug),
      { eyebrow: `Case study ${pad(i + 1)} / ${pad(ALL_PROJECTS.length)}`, title: p.name, accent: p.accentColor.hex },
    ])
  ),
}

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
        <RouteWarmup routes={WARMUP_ROUTES} images={WARMUP_IMAGES} />
        <PauseOffscreen />
        <RouteTransitionCurtain destinations={TRANSITION_DESTINATIONS} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
