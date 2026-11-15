'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface RouteWarmupProps {
  /** Routes to prefetch into the client router cache. */
  routes: string[];
  /** Image URLs to warm in the browser image cache. */
  images: string[];
}

export function RouteWarmup({ routes, images }: RouteWarmupProps) {
  const router = useRouter();

  useEffect(() => {
    // Only run in the browser
    if (typeof window === 'undefined') return;

    const warmup = () => {
      // 1. Preload Next.js RSC payloads and bundles into client router cache
      routes.forEach((route) => {
        try {
          router.prefetch(route);
        } catch {
          // Ignore any prefetch errors
        }
      });

      // 2. Pre-cache and decode project images into the browser image cache
      images.forEach((src) => {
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
    // routes/images come from a static server-rendered array; re-running on
    // identity change is harmless (prefetch is deduped by the router).
  }, [router, routes, images]);

  return null;
}

export default RouteWarmup;
