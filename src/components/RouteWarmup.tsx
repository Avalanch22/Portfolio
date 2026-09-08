'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const PRELOAD_ROUTES = [
  '/',
  '/projects/code-annotator',
  '/projects/the-delhi-effect',
  '/projects/sentiscope',
];

const PRELOAD_IMAGES = [
  '/projects/code-annotator.webp',
  '/projects/the-delhi-effect.webp',
  '/projects/sentiscope.webp',
];

export function RouteWarmup() {
  const router = useRouter();

  useEffect(() => {
    // Only run in the browser
    if (typeof window === 'undefined') return;

    const warmup = () => {
      // 1. Preload Next.js RSC payloads and bundles into client router cache
      PRELOAD_ROUTES.forEach((route) => {
        try {
          router.prefetch(route);
        } catch {
          // Ignore any prefetch errors
        }
      });

      // 2. Pre-cache and decode project images into the browser image cache
      PRELOAD_IMAGES.forEach((src) => {
        try {
          const img = new Image();
          img.src = src;
        } catch {
          // Ignore any image cache errors
        }
      });
    };

    // Defer to idle time so initial rendering and hero animation get full CPU priority
    if ('requestIdleCallback' in window) {
      const handle = (window as Window).requestIdleCallback(warmup, { timeout: 2000 });
      return () => (window as Window).cancelIdleCallback(handle);
    } else {
      const timer = setTimeout(warmup, 800);
      return () => clearTimeout(timer);
    }
  }, [router]);

  return null;
}

export default RouteWarmup;
