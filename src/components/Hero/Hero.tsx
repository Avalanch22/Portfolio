'use client'

import { useRef, useState } from 'react'
import { FaCheck } from 'react-icons/fa'
import dynamic from 'next/dynamic'
import styles from './Hero.module.css'
import { HandwritingText } from '@/components/ui/handwriting-text'
import { useDeferredMount } from '@/components/ui/use-deferred-mount'

// Shown until the WebGL gradient mounts (and as its loading state).
const GradientFallback = () => (
  <div
    className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-[#0a0a0a] to-purple-950/20 pointer-events-none"
    style={{ zIndex: 0 }}
  />
)

const AnimatedGradient = dynamic(() => import('@/components/ui/animated-gradient'), {
  ssr: false,
  loading: GradientFallback,
})

/** Base colour of the hero gradient (Prism uses #050505). */
const HERO_BASE = '#0c1f3d'

// Prism, with its near-black base lifted to a deep navy: between light sweeps the hero glows
// dark blue instead of going black.
const GRADIENT_CONFIG = { preset: "Prism" as const, speed: 25, color1: HERO_BASE };
const NOISE_CONFIG = { opacity: 0.08, scale: 1.2 };

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  // Only set up WebGL once the hero is actually on screen and no page transition is running.
  const showGradient = useDeferredMount(sectionRef)
  const [downloadState, setDownloadState] = useState<'idle' | 'animating' | 'downloaded'>('idle')

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (downloadState !== 'idle') {
      e.preventDefault()
      return
    }
    
    setDownloadState('animating')
    
    setTimeout(() => {
      setDownloadState('downloaded')
    }, 1500)
  }

  return (
    <section ref={sectionRef} id="hero" data-pause-offscreen className={`${styles.heroSection} relative`}>
      {/* Animated WebGL Gradient Background */}
      {/* The tint stays underneath, so the hero never drops to flat black between light sweeps */}
      <GradientFallback />
      {showGradient && (
        <AnimatedGradient
          config={GRADIENT_CONFIG}
          noise={NOISE_CONFIG}
          style={{ zIndex: 0 }}
          className="opacity-75"
        />
      )}
      
      <div className={`container ${styles.heroContainer} relative z-20`}>
        {/* Main Introduction Content */}
        <div className={styles.heroContent}>
          <p className={`${styles.subtitle} fade-up delay-1`}>
            <span className={styles.highlight}>Hello, I&apos;m</span>
          </p>
          <h1 className={`${styles.title} fade-up delay-2`}>Bishal Das</h1>
          <h2 className={`${styles.role} fade-up delay-3`}>
            <div>Software Engineer</div>
            <div className="relative inline-flex items-center justify-center min-h-[1.4em] mt-1 align-middle max-w-full">
              <HandwritingText 
                words={["Creative Designer", "UI/UX Enthusiast", "Creative Developer"]} 
                className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.5)] max-w-full" 
                height="1.35em"
                interval={3600}
                duration={1.5}
                strokeWidth={1.8}
              />
            </div>
          </h2>
          <p className={`${styles.description} fade-up delay-2`}>
            I build responsive, modern, and accessible digital experiences that balance aesthetics and scalable performance.
          </p>
          <div className={`${styles.ctaGroup} fade-up delay-3`}>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={() => {
                const section = document.getElementById('projects')
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth' })
                  // Reset the URL hash so the button always works
                  history.replaceState(null, '', window.location.pathname)
                }
              }}
            >
              View My Work
            </button>
            <a 
              href="/resume.pdf" 
              download 
              onClick={handleDownload}
              className={`${styles.btn} ${styles.btnSecondary} ${styles.btnDownload} ${
                downloadState === 'animating' ? styles.downloadAnimating : 
                downloadState === 'downloaded' ? styles.downloadDownloaded : ''
              }`}
            >
              {downloadState === 'idle' && "Download Resume"}
              {downloadState === 'animating' && <FaCheck className={styles.tickIcon} />}
              {downloadState === 'downloaded' && "Downloaded"}
            </a>
          </div>
        </div>
      </div>
      
      <div className={`${styles.scrollIndicator} fade-up delay-4 z-20`}>
        <span>Scroll Down</span>
      </div>

      {/* Bottom fade (no backdrop blur: it would re-blur the WebGL canvas every frame) */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-[5]"
        style={{
          background: 'linear-gradient(to top, #0a0a0a 20%, transparent)',
          maskImage: 'linear-gradient(to top, black 10%, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent)'
        }} 
      />
    </section>
  )
}
