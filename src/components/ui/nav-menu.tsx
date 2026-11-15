'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface NavMenuItem {
  label: string;
  icon: React.ReactNode;
  /** In-page anchor, e.g. "#about". */
  href: `#${string}`;
}

/**
 * Highlights the section currently in the middle of the viewport.
 * Uses IntersectionObserver so nothing runs on scroll.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
        else if (window.scrollY < window.innerHeight / 2) setActive(null); // back in the hero
      },
      // A thin band across the middle of the screen decides which section is "current".
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

export function NavMenu({ items }: { items: NavMenuItem[] }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(items.map((item) => item.href.slice(1)));

  // On open, focus the first link (keyboard users land inside the menu); Escape closes and refocuses the trigger.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return; // let the browser follow the link
    e.preventDefault();
    setOpen(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', window.location.pathname);
  };

  const duration = reduceMotion ? 0 : 1;
  const panelVariants: Variants = {
    closed: { opacity: 0, scale: 0.92, y: -8, transition: { duration: 0.16 * duration, ease: 'easeIn' } },
    open: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.22 * duration,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.035 * duration,
        delayChildren: 0.04 * duration,
      },
    },
  };
  const itemVariants: Variants = {
    closed: { opacity: 0, x: 10 },
    open: { opacity: 1, x: 0, transition: { duration: 0.22 * duration, ease: 'easeOut' } },
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'relative z-[1002] flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,border-color,box-shadow] duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]',
          open
            ? 'border-blue-400/60 bg-blue-600 shadow-[0_0_24px_rgba(59,130,246,0.55)]'
            : 'border-white/15 bg-neutral-900/90 hover:border-blue-400/60 hover:bg-neutral-800'
        )}
      >
        {/* Hamburger → X, transforms only */}
        <span aria-hidden="true" className="relative block h-3.5 w-[18px]">
          {[0, 1, 2].map((line) => (
            <span
              key={line}
              className={cn(
                'absolute left-0 h-[2px] w-full rounded-full bg-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]',
                line === 0 && (open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'),
                line === 1 && (open ? 'top-1/2 -translate-y-1/2 scale-x-0 opacity-0' : 'top-1/2 -translate-y-1/2'),
                line === 2 && (open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0')
              )}
            />
          ))}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Click-away layer: a light dim, no blur (cheap to composite over the WebGL backgrounds) */}
            <motion.div
              key="backdrop"
              aria-hidden="true"
              className="fixed inset-0 z-[1000] bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 * duration }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="panel"
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-label="Site navigation"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="closed"
              style={{ transformOrigin: 'top right' }}
              className="absolute right-0 top-full z-[1001] mt-3 w-60 rounded-2xl border border-white/10 bg-[#0d0f14]/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            >
              <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                Navigate
              </p>
              <nav>
                <ul>
                  {items.map((item, idx) => {
                    const isActive = active === item.href.slice(1);
                    return (
                      <motion.li key={item.href} variants={itemVariants}>
                        <a
                          href={item.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => handleItemClick(e, item.href)}
                          className={cn(
                            'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-150',
                            'focus-visible:bg-white/[0.07] focus-visible:outline-none',
                            isActive ? 'bg-blue-500/10 text-white' : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
                          )}
                        >
                          <span
                            className={cn(
                              'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150',
                              isActive
                                ? 'border-blue-400/50 bg-blue-500/15 text-blue-300'
                                : 'border-white/10 bg-white/[0.04] text-neutral-400 group-hover:border-blue-400/40 group-hover:text-blue-300'
                            )}
                          >
                            {item.icon}
                          </span>
                          <span className="flex-1 font-medium">{item.label}</span>
                          {isActive ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
                          ) : (
                            <span className="font-mono text-[10px] text-neutral-600 transition-colors group-hover:text-neutral-400">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          )}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NavMenu;
