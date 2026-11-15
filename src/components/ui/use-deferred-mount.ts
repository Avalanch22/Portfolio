'use client';

import { useEffect, useState, type RefObject } from 'react';
import { isPageTransitionActive, PAGE_TRANSITION_END_EVENT } from './route-transition-curtain';

/**
 * Returns true once `ref` is near the viewport AND no page transition is running.
 * Use it to delay expensive work (e.g. WebGL setup) so it never blocks the
 * transition curtain, and never runs for sections the visitor didn't land on.
 * Latches: once true it stays true.
 */
export function useDeferredMount<T extends Element>(ref: RefObject<T | null>, rootMargin = '200px') {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || ready) return;

    let inView = false;
    let settled = !isPageTransitionActive();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        check();
      },
      { rootMargin }
    );
    const onTransitionEnd = () => {
      settled = true;
      check();
    };
    function check() {
      if (inView && settled) setReady(true);
    }

    observer.observe(el);
    window.addEventListener(PAGE_TRANSITION_END_EVENT, onTransitionEnd);
    return () => {
      observer.disconnect();
      window.removeEventListener(PAGE_TRANSITION_END_EVENT, onTransitionEnd);
    };
  }, [ref, rootMargin, ready]);

  return ready;
}
