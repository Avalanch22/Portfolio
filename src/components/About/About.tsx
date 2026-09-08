'use client';

import dynamic from 'next/dynamic';
import styles from './About.module.css';

const BlackHoleHeroSection = dynamic(
  () => import('@/components/ui/black-hole').then((mod) => mod.BlackHoleHeroSection),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-black/30 rounded-2xl">
        <div className="w-24 h-24 rounded-full border border-blue-500/20 animate-pulse" />
      </div>
    ),
  }
);

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>

        <div className={styles.aboutGrid}>
          {/* Left Text & Stats Content */}
          <div className={styles.aboutText}>
            <p>
              I am a passionate developer with a keen eye for design. I specialize in building robust applications that provide exceptional user experiences.
            </p>
            <p>
              My approach combines clean code architecture with modern design trends like glassmorphism, dynamic typography, and fluid micro-animations.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source, or refining my craft.
            </p>

            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statNum}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNum}>20+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
            </div>
          </div>

          {/* Right Section: Relativistic Black Hole simulation aligned with left text top and bottom */}
          <div className="relative w-full h-[320px] sm:h-[380px] lg:h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] self-stretch flex items-center justify-center overflow-hidden rounded-2xl">
            {/* Black hole canvas with feathered edges */}
            <div
              className="w-full h-full relative"
              style={{
                maskImage:
                  'radial-gradient(ellipse 96% 96% at 50% 50%, black 80%, rgba(0,0,0,0.6) 92%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 96% 96% at 50% 50%, black 80%, rgba(0,0,0,0.6) 92%, transparent 100%)',
              }}
            >
              <BlackHoleHeroSection
                focus={[0.5, 0.5]}
                vignette={0.35}
                className="w-full h-full !min-h-0"
              />
            </div>

            {/* Perimeter edge soft blur to blend seamlessly with #0a0a0a */}
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                boxShadow: 'inset 0 0 35px 15px #0a0a0a',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
