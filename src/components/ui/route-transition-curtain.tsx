'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import styles from './route-transition-curtain.module.css';

export type CurtainState = 'idle' | 'covering' | 'holding' | 'revealing';

const COVER_DURATION = 400; // 0.4s appear
const MIN_HOLD_DURATION = 1750; // 1.75s hold allows name animation to exit right without looping back
const REVEAL_DURATION = 550; // 0.55s disappear

const NAME_CHARS = [
  { char: 'B', isAccent: false },
  { char: 'I', isAccent: false },
  { char: 'S', isAccent: false },
  { char: 'H', isAccent: false },
  { char: 'A', isAccent: false },
  { char: 'L', isAccent: false },
  { char: ' ', isAccent: false },
  { char: 'D', isAccent: true },
  { char: 'A', isAccent: true },
  { char: 'S', isAccent: true },
];

export function startPageTransition(href: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('portfolio:page-transition-start', {
        detail: { href },
      })
    );
  }
}

export function RouteTransitionCurtain() {
  const pathname = usePathname();
  const [curtainState, setCurtainState] = useState<CurtainState>('idle');
  const [displayText, setDisplayText] = useState('Loading Experience...');
  
  const originPathRef = useRef<string>('');
  const routeLoadedRef = useRef<boolean>(false);
  const minHoldDoneRef = useRef<boolean>(false);
  const activeRef = useRef<boolean>(false);

  const coveringTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const minHoldTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const revealTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const safetyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clear all timers
  const clearAllTimers = () => {
    if (coveringTimeoutRef.current) clearTimeout(coveringTimeoutRef.current);
    if (minHoldTimeoutRef.current) clearTimeout(minHoldTimeoutRef.current);
    if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current);
    if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
  };

  // Trigger reveal animation (sweeping up to unveil the page)
  const triggerReveal = () => {
    // Prevent double firing
    if (!activeRef.current) return;
    activeRef.current = false;

    clearAllTimers();
    setCurtainState('revealing');

    revealTimeoutRef.current = setTimeout(() => {
      setCurtainState('idle');
      routeLoadedRef.current = false;
      minHoldDoneRef.current = false;
    }, REVEAL_DURATION);
  };

  // 1. Listen for page transition trigger
  useEffect(() => {
    const handleTransitionStart = (e: Event) => {
      // If already transitioning, don't interrupt
      if (activeRef.current) return;

      const customEvent = e as CustomEvent<{ href: string }>;
      const targetHref = customEvent.detail?.href || '';

      // Contextual title
      if (targetHref.includes('/projects/')) {
        setDisplayText('Loading Project Case Study...');
      } else if (targetHref === '/' || targetHref.startsWith('/#')) {
        setDisplayText('Returning to Portfolio...');
      } else {
        setDisplayText('Loading Experience...');
      }

      originPathRef.current = typeof window !== 'undefined' ? window.location.pathname : '';
      routeLoadedRef.current = false;
      minHoldDoneRef.current = false;
      activeRef.current = true;
      clearAllTimers();

      // Step 1: Smoothly sweep in from bottom (0.65s)
      setCurtainState('covering');

      // Step 2: After 0.65s, covering animation has completed
      coveringTimeoutRef.current = setTimeout(() => {
        setCurtainState('holding');

        // Step 3: Enforce at least 1.0s stay duration
        minHoldTimeoutRef.current = setTimeout(() => {
          minHoldDoneRef.current = true;

          // If the destination route has already finished mounting, reveal now!
          if (routeLoadedRef.current) {
            triggerReveal();
          }
        }, MIN_HOLD_DURATION);
      }, COVER_DURATION);

      // Safety timeout: dismiss curtain after 6.0s if anything hangs
      safetyTimeoutRef.current = setTimeout(() => {
        if (activeRef.current) {
          triggerReveal();
        }
      }, 6000);
    };

    window.addEventListener('portfolio:page-transition-start', handleTransitionStart);
    return () => {
      window.removeEventListener('portfolio:page-transition-start', handleTransitionStart);
      clearAllTimers();
    };
  }, []);

  // 2. Watch for pathname change to signal destination route has mounted
  useEffect(() => {
    if (!activeRef.current) return;

    if (pathname && originPathRef.current && pathname !== originPathRef.current) {
      routeLoadedRef.current = true;

      // Only reveal if BOTH the 1.0s minimum hold timer has elapsed AND we are holding
      if (curtainState === 'holding' && minHoldDoneRef.current) {
        triggerReveal();
      }
    }
  }, [pathname, curtainState]);

  // When idle, unmount completely from DOM so no ghost lines or styles ever render
  if (curtainState === 'idle') {
    return null;
  }

  const stateClass =
    curtainState === 'covering'
      ? styles.covering
      : curtainState === 'holding'
      ? styles.holding
      : curtainState === 'revealing'
      ? styles.revealing
      : '';

  return (
    <aside
      aria-label="Page loading transition"
      className={`${styles.curtainOverlay} ${stateClass}`}
    >
      {/* Laser scan line at top boundary */}
      <div className={styles.scanLine} />

      {/* Ambient glowing radial aura */}
      <div className={styles.auraGlow} />

      {/* Center status brand & loading telemetry */}
      <div className={styles.centerContent}>
        {/* Kinetic letter stream: letters glide from left, decelerate in center, and exit right */}
        <div className={styles.nameStreamWrapper} aria-label="Bishal Das">
          {NAME_CHARS.map((item, idx) => {
            if (item.char === ' ') return null;
            return (
              <span
                key={idx}
                style={
                  {
                    '--i': idx,
                    '--slot': `calc((${idx} - 4.5) * clamp(1.1rem, 3.2vw, 1.7rem))`,
                  } as React.CSSProperties
                }
                className={`${styles.streamChar} ${item.isAccent ? styles.accentChar : ''}`}
              >
                {item.char}
              </span>
            );
          })}
        </div>

        <div className={styles.statusText}>
          <span>{displayText}</span>
        </div>
      </div>
    </aside>
  );
}

export default RouteTransitionCurtain;
