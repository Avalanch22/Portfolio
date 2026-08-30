'use client'

import { useState, useRef } from 'react'
import { FaCheck } from 'react-icons/fa'
import { Sparkles } from 'lucide-react'
import styles from './Hero.module.css'
import { FloatingPaths } from '@/components/ui/background-paths'
import { SqueezeCarousel, type SqueezeSlide } from '@/components/ui/carousel-squeeze'
import { GooeyText } from '@/components/ui/gooey-text-morphing'

const slides: SqueezeSlide[] = [
    {
        id: "frontend",
        title: "Frontend Engineering",
        description: "Building responsive and performant user interfaces with React, Next.js, and modern CSS.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Frontend</span>,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "Code on a screen",
    },
    {
        id: "uiux",
        title: "UI/UX Design",
        description: "Crafting intuitive and engaging user experiences with a focus on accessibility and aesthetics.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Design</span>,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
        imageAlt: "Design wireframes and sketches",
    },
    {
        id: "backend",
        title: "Backend Architecture",
        description: "Designing scalable APIs and robust database structures to power complex applications.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Backend</span>,
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop",
        imageAlt: "Server racks with glowing lights",
    },
    {
        id: "fullstack",
        title: "Full Stack Development",
        description: "End-to-end application development seamlessly integrating modern frontend and backend technologies.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Full Stack</span>,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "Developer setup with multiple monitors",
    },
    {
        id: "cloud",
        title: "Cloud Infrastructure",
        description: "Deploying and maintaining highly available cloud infrastructure using AWS, Vercel, and Docker.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Cloud</span>,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        imageAlt: "Abstract network nodes in space",
    },
    {
        id: "database",
        title: "Database Design",
        description: "Architecting efficient and scalable database schemas using PostgreSQL, MongoDB, and Redis.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Data</span>,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "Data analytics on screens",
    },
    {
        id: "performance",
        title: "Performance Optimization",
        description: "Enhancing web performance through code splitting, caching strategies, and asset optimization.",
        overlay: <span className="text-sm font-medium tracking-tight text-white">Speed</span>,
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "High speed abstract light trails",
    }
];

export default function Hero() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [downloadState, setDownloadState] = useState<'idle' | 'animating' | 'downloaded'>('idle')
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    // Calculate rotation (-15 to 15 degrees)
    const rotateX = ((y - centerY) / centerY) * -15
    const rotateY = ((x - centerX) / centerX) * 15

    setRotation({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 })
  }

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
    <section id="hero" className={`${styles.heroSection} relative`}>
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      
      <div className={`container ${styles.heroContainer} relative z-20`}>
        
        {/* Left Text Content */}
        <div className={styles.heroContent}>
          <p className={`${styles.subtitle} fade-up delay-1`}>
            <span className={styles.highlight}>Hello, I'm</span>
          </p>
          <h1 className={`${styles.title} fade-up delay-2`}>Bishal Das</h1>
          <h2 className={`${styles.role} fade-up delay-3`}>
            Software Engineer <br className="hidden lg:block" />
            <span className="flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-1 lg:gap-2 mt-2">
              <span className="hidden lg:inline-block">&</span> 
              <span className="relative inline-block h-[1.2em] w-[260px] sm:w-[320px] md:w-[400px] align-middle">
                <GooeyText 
                  texts={["Creative Designer", "UI/UX Enthusiast", "Creative Developer"]} 
                  textClassName="left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 top-0 whitespace-nowrap !text-blue-500" 
                  className="w-full h-full"
                  morphTime={1}
                  cooldownTime={3}
                />
              </span>
            </span>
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
        
        {/* Right UI Heavy Interactive Component */}
        <div className={`${styles.interactiveWrapper} fade-up delay-4 relative z-10 pointer-events-auto`}>
          <div className="w-full h-full flex flex-col justify-center">
            <SqueezeCarousel 
              slides={slides} 
              accent="#3b82f6" 
              accentForeground="#ffffff" 
              height="clamp(150px, 40cqi, 400px)"
              radius={12}
              controls={false}
              autoplay={true}
              interval={4000}
            />
          </div>
        </div>

      </div>
      
      <div className={`${styles.scrollIndicator} fade-up delay-4 z-20`}>
        <span>Scroll Down</span>
      </div>

      {/* Bottom Blur/Fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-[5]"
        style={{
          background: 'linear-gradient(to top, #0a0a0a 20%, transparent)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          maskImage: 'linear-gradient(to top, black 10%, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent)'
        }} 
      />
    </section>
  )
}
