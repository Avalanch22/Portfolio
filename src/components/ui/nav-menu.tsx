'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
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

/** Radius of the trigger button; the panel grows out of (and collapses back into) this circle. */
const TRIGGER_R = 22;
const ORIGIN = `calc(100% - ${TRIGGER_R}px) ${TRIGGER_R}px`;
const EASE_INOUT = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function NavMenu({ items }: { items: NavMenuItem[] }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(items.map((item) => item.href.slice(1)));

  // The highlight rests on the current section and follows pointer/keyboard focus.
  const highlighted = hovered ?? (active ? `#${active}` : null);

  // On open, focus the first link (keyboard users land inside the menu); Escape closes and refocuses the trigger.
  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 120
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, reduceMotion]);

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return; // let the browser follow the link
    e.preventDefault();
    setOpen(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', window.location.pathname);
  };

  const handleBackToTop = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', window.location.pathname);
  };

  // Up/Down arrows move between links, wrapping at the ends.
  const handleListKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a'));
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = (current + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
    links[next]?.focus();
  };

  const panelVariants: Variants = reduceMotion
    ? {
        closed: { opacity: 0, transition: { duration: 0.12 } },
        open: { opacity: 1, transition: { duration: 0.12 } },
      }
    : {
        closed: {
          clipPath: `circle(${TRIGGER_R}px at ${ORIGIN})`,
          transition: { duration: 0.38, ease: EASE_INOUT, when: 'afterChildren' },
        },
        open: {
          clipPath: `circle(160% at ${ORIGIN})`,
          transition: { duration: 0.55, ease: EASE_INOUT, delayChildren: 0.14, staggerChildren: 0.045 },
        },
      };

  // Labels rise out of a masked line, like type being set.
  const labelVariants: Variants = reduceMotion
    ? { closed: { y: 0 }, open: { y: 0 } }
    : {
        closed: { y: '110%', transition: { duration: 0.18, ease: 'easeIn' } },
        open: { y: '0%', transition: { duration: 0.5, ease: EASE_OUT } },
      };
  const fadeVariants: Variants = reduceMotion
    ? { closed: { opacity: 1 }, open: { opacity: 1 } }
    : {
        closed: { opacity: 0, transition: { duration: 0.12 } },
        open: { opacity: 1, transition: { duration: 0.4, ease: EASE_OUT } },
      };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setHovered(null); // highlight starts on the current section each time
          setOpen((v) => !v);
        }}
        className={cn(
          'group/trigger relative z-[1002] flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,border-color,box-shadow] duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]',
          open
            ? 'border-white/10 bg-white/[0.06] hover:bg-white/[0.12]'
            : 'border-white/15 bg-neutral-900/90 hover:border-blue-400/60 hover:bg-neutral-800 hover:shadow-[0_0_20px_rgba(59,130,246,0.35)]'
        )}
      >
        {/* Hamburger → X, transforms only. The short middle line stretches on hover. */}
        <span aria-hidden="true" className="relative block h-3 w-[18px]">
          {[0, 1, 2].map((line) => (
            <span
              key={line}
              className={cn(
                'absolute right-0 h-[2px] rounded-full bg-white transition-[transform,opacity,width] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]',
                line === 0 && (open ? 'top-1/2 w-full -translate-y-1/2 rotate-45' : 'top-0 w-full'),
                line === 1 &&
                  (open
                    ? 'top-1/2 w-full -translate-y-1/2 scale-x-0 opacity-0'
                    : 'top-1/2 w-[60%] -translate-y-1/2 group-hover/trigger:w-full'),
                line === 2 && (open ? 'top-1/2 w-full -translate-y-1/2 -rotate-45' : 'bottom-0 w-full')
              )}
            />
          ))}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Click-away layer: a dim, no blur (cheap to composite over the WebGL backgrounds) */}
            <motion.div
              key="backdrop"
              aria-hidden="true"
              className="fixed inset-0 z-[1000] bg-black/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3, delay: reduceMotion ? 0 : 0.1 } }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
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
              className="absolute right-0 top-0 z-[1001] w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0e13] will-change-[clip-path]"
            >
              {/* Faint blue glow bleeding from the trigger corner, so the panel reads as born from the button */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_65%)]"
              />

              {/* Header row shares its height with the trigger, which sits in the top-right corner */}
              <motion.div variants={fadeVariants} className="relative flex h-11 items-center pl-5 pr-14">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">Menu</span>
              </motion.div>

              <nav className="relative px-2 pb-2 pt-3">
                <ul onKeyDown={handleListKeyDown} onMouseLeave={() => setHovered(null)}>
                  {items.map((item, idx) => {
                    const isActive = active === item.href.slice(1);
                    const isHighlighted = highlighted === item.href;
                    return (
                      <li key={item.href} className="relative">
                        {isHighlighted && (
                          <motion.span
                            layoutId="nav-menu-highlight"
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl bg-white/[0.06]"
                            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 38 }}
                          />
                        )}
                        <a
                          href={item.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => handleItemClick(e, item.href)}
                          onMouseEnter={() => setHovered(item.href)}
                          onFocus={() => setHovered(item.href)}
                          className="group relative flex items-center gap-4 rounded-2xl px-3 py-3 outline-none focus-visible:ring-1 focus-visible:ring-blue-400/60"
                        >
                          <motion.span
                            variants={fadeVariants}
                            className={cn(
                              'w-5 font-mono text-[10px] tabular-nums transition-colors duration-200',
                              isActive ? 'text-blue-400' : isHighlighted ? 'text-neutral-400' : 'text-neutral-600'
                            )}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </motion.span>

                          <span className="flex-1 overflow-hidden py-0.5">
                            <motion.span
                              variants={labelVariants}
                              className={cn(
                                'block text-[15px] font-bold uppercase tracking-[0.08em] transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] font-syncopate',
                                isActive || isHighlighted ? 'text-white' : 'text-neutral-400'
                              )}
                            >
                              <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1">
                                {item.label}
                              </span>
                            </motion.span>
                          </span>

                          <motion.span
                            variants={fadeVariants}
                            className={cn(
                              'flex h-5 w-5 items-center justify-center transition-colors duration-200',
                              isActive ? 'text-blue-400' : isHighlighted ? 'text-neutral-300' : 'text-neutral-600'
                            )}
                          >
                            {item.icon}
                          </motion.span>

                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                variants={fadeVariants}
                className="relative flex items-center justify-between border-t border-white/[0.06] px-5 py-3"
              >
                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="group inline-flex items-center gap-2 rounded-md font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400/60"
                >
                  <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  Back to top
                </button>
                <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-600 sm:inline-flex">
                  <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-neutral-400">Esc</kbd>
                  to close
                </span>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NavMenu;
