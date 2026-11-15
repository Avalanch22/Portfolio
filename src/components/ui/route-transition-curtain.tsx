'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import styles from './route-transition-curtain.module.css';

/** What the curtain shows while covering the screen on the way to a route. */
export interface TransitionDestination {
  eyebrow: string;
  title: string;
  /** Hex colour for the leading wipe panel and progress bar. */
  accent: string;
}

type Phase = 'idle' | 'covering' | 'holding' | 'revealing';

const TRANSITION_EVENT = 'portfolio:page-transition-start';
/** Fired on window once the curtain has fully lifted. */
export const PAGE_TRANSITION_END_EVENT = 'portfolio:page-transition-end';

let transitionActive = false;
/** True while the curtain is covering, holding or revealing. */
export const isPageTransitionActive = () => transitionActive;

// Keep in sync with the animation durations/delays in route-transition-curtain.module.css.
const COVER_MS = 560; // accent panel 480ms, main panel 480ms + 80ms delay
const MIN_HOLD_MS = 320; // long enough to read the destination title on fast navigations
const REVEAL_MS = 640; // main panel 560ms, accent panel 560ms + 80ms delay
const SAFETY_MS = 6000; // never leave the screen covered if navigation stalls

const FALLBACK: TransitionDestination = { eyebrow: 'Loading', title: 'Bishal Das', accent: '#3b82f6' };

const pathOf = (href: string) => href.split(/[?#]/)[0] || '/';

/**
 * Asks the mounted curtain to cover the screen and then navigate to `href`.
 * Returns false when no curtain is mounted, in which case the caller should navigate itself.
 */
export function startPageTransition(href: string): boolean {
  if (typeof window === 'undefined') return false;
  const event = new CustomEvent(TRANSITION_EVENT, { detail: { href }, cancelable: true });
  // The curtain calls preventDefault() to claim the navigation.
  return !window.dispatchEvent(event);
}

/**
 * Full-screen page transition: cover → navigate → reveal.
 * Navigation only starts once the screen is fully covered, so the old/new page swap is never visible.
 */
export function RouteTransitionCurtain({
  destinations,
}: {
  destinations: Record<string, TransitionDestination>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [destination, setDestination] = useState<TransitionDestination>(FALLBACK);

  // Latest props for the long-lived listener below.
  const routerRef = useRef(router);
  const destinationsRef = useRef(destinations);
  useEffect(() => {
    routerRef.current = router;
    destinationsRef.current = destinations;
  }, [router, destinations]);

  /** Set by the main effect; called when `pathname` changes. */
  const onPathnameRef = useRef<(path: string) => void>(() => {});

  // State machine: cover → navigate → (destination mounted) → reveal.
  useEffect(() => {
    let active = false;
    let revealing = false;
    let targetPath: string | null = null;
    let holdStart = 0;
    let timers: number[] = [];

    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    const reveal = () => {
      if (!active || revealing) return;
      revealing = true;
      clearTimers();
      setPhase('revealing');
      later(() => {
        active = false;
        revealing = false;
        targetPath = null;
        transitionActive = false;
        setPhase('idle');
        window.dispatchEvent(new Event(PAGE_TRANSITION_END_EVENT));
      }, REVEAL_MS);
    };

    // Reveal once the minimum hold has passed and the new page has had a frame to paint.
    const scheduleReveal = () => {
      const wait = Math.max(0, MIN_HOLD_MS - (performance.now() - holdStart));
      later(() => requestAnimationFrame(() => requestAnimationFrame(reveal)), wait);
    };

    onPathnameRef.current = (path) => {
      if (active && !revealing && targetPath === path) scheduleReveal();
    };

    const onStart = (e: Event) => {
      e.preventDefault(); // claim the navigation (see startPageTransition)
      if (active) return;

      const href = (e as CustomEvent<{ href: string }>).detail?.href ?? '/';
      const path = pathOf(href);

      active = true;
      transitionActive = true;
      revealing = false;
      targetPath = null;
      clearTimers();
      setDestination(destinationsRef.current[path] ?? FALLBACK);
      setPhase('covering');

      later(() => {
        setPhase('holding');
        holdStart = performance.now();
        targetPath = path;
        routerRef.current.push(href);
        // Same-path navigations (e.g. only the hash differs) never change `pathname`.
        if (path === window.location.pathname) scheduleReveal();
      }, COVER_MS);

      later(reveal, SAFETY_MS);
    };

    window.addEventListener(TRANSITION_EVENT, onStart);
    return () => {
      window.removeEventListener(TRANSITION_EVENT, onStart);
      clearTimers();
      onPathnameRef.current = () => {};
    };
  }, []);

  // Destination route mounted → reveal.
  useEffect(() => {
    if (pathname) {
      onPathnameRef.current(pathname);
    }
  }, [pathname]);

  if (phase === 'idle') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`${destination.eyebrow} ${destination.title}`}
      className={cn(styles.root, styles[phase])}
      style={{ '--accent': destination.accent } as React.CSSProperties}
    >
      <div className={styles.panelAccent} />
      <div className={styles.panelMain}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>{destination.eyebrow}</span>
          <span className={styles.titleMask}>
            <span className={styles.title}>{destination.title}</span>
          </span>
          <span className={styles.progress}>
            <span className={styles.progressBar} />
          </span>
        </div>
        <span className={styles.signature}>Bishal Das · Portfolio</span>
      </div>
    </div>
  );
}

export default RouteTransitionCurtain;
