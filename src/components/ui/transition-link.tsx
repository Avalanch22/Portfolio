'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startPageTransition } from './route-transition-curtain';

export interface TransitionLinkProps extends Omit<React.ComponentProps<typeof Link>, 'href'> {
  href: string;
}

/**
 * Internal link that plays the full-screen page transition before navigating.
 * Same-page hash links smooth-scroll instead; external links and modified clicks behave normally.
 */
export function TransitionLink({ href, onClick, prefetch = true, ...props }: TransitionLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (props.target === '_blank' || /^(https?:|mailto:|tel:)/.test(href)) return;

    e.preventDefault();

    const [targetPath, hash] = href.split('#');
    const currentPath = window.location.pathname;
    if (targetPath === '' || targetPath === currentPath) {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', `${currentPath}#${hash}`);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // The curtain navigates once the screen is covered; fall back to a plain push if it isn't mounted.
    if (!startPageTransition(href)) router.push(href);
  };

  return <Link href={href} prefetch={prefetch} onClick={handleClick} {...props} />;
}

export default TransitionLink;
