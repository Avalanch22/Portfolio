'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Pauses endless CSS animations while they are off screen. Browsers keep running them (and
 * some, like the .gradient-text shimmer or a filter pulse, repaint on every frame), which
 * adds up across the page. Marks `.gradient-text` and anything with `data-pause-offscreen`
 * with `data-offscreen` while it is out of view; globals.css pauses animations inside it.
 */
export default function PauseOffscreen() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.gradient-text, [data-pause-offscreen]');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute('data-offscreen');
          else e.target.setAttribute('data-offscreen', '');
        }
      },
      { rootMargin: '100px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
