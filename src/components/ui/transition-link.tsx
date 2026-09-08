'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { startPageTransition } from './route-transition-curtain';

export interface TransitionLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick' | 'children'> {
  href: string;
  loadingText?: string;
  loadingContent?: React.ReactNode;
  showSpinner?: boolean;
  spinnerPosition?: 'left' | 'right';
  className?: string;
  activeLoadingClassName?: string;
  prefetch?: boolean;
  children: React.ReactNode | ((props: { isLoading: boolean }) => React.ReactNode);
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function LoadingSpinner({
  className = 'w-4 h-4',
}: {
  className?: string;
}) {
  return (
    <svg
      className={cn('animate-spin inline-block shrink-0', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export function TransitionLink({
  href,
  loadingText,
  loadingContent,
  showSpinner = true,
  spinnerPosition = 'right',
  className,
  activeLoadingClassName,
  prefetch = true,
  children,
  onClick,
  ...props
}: TransitionLinkProps) {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);

  // Reset navigation indicator on path change
  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);

      // If modifier keys are pressed (open in new tab), let default browser behavior handle it
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      // External or protocols
      if (
        href.startsWith('http:') ||
        href.startsWith('https:') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        props.target === '_blank'
      ) {
        return;
      }

      // Handle same-page hash jump smoothly without reloading
      if (typeof window !== 'undefined') {
        const [targetPath, targetHash] = href.split('#');
        const currentPath = window.location.pathname;
        const isCurrentPage =
          targetPath === '' ||
          targetPath === currentPath ||
          (targetPath === '/' && currentPath === '/');

        if (isCurrentPage) {
          if (targetHash) {
            e.preventDefault();
            const elem = document.getElementById(targetHash);
            if (elem) {
              elem.scrollIntoView({ behavior: 'smooth' });
              history.replaceState(null, '', `${currentPath}#${targetHash}`);
              return;
            }
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
        }
      }

      // Trigger the hardware-accelerated GPU transition curtain
      startPageTransition(href);

      // Show immediate button visual feedback without stalling the Next.js router
      setIsNavigating(true);

      // Safety timeout to reset state if navigation is interrupted
      setTimeout(() => {
        setIsNavigating(false);
      }, 3000);
    },
    [href, onClick, props.target]
  );

  const renderContent = () => {
    if (isNavigating) {
      if (loadingContent) {
        return loadingContent;
      }
      if (loadingText) {
        return (
          <span className="inline-flex items-center gap-2">
            {spinnerPosition === 'left' && showSpinner && <LoadingSpinner />}
            <span>{loadingText}</span>
            {spinnerPosition === 'right' && showSpinner && <LoadingSpinner />}
          </span>
        );
      }
    }

    if (typeof children === 'function') {
      return children({ isLoading: isNavigating });
    }

    return children;
  };

  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={handleClick}
      aria-busy={isNavigating}
      data-nav-loading={isNavigating ? 'true' : undefined}
      className={cn(
        className,
        isNavigating && [
          'cursor-wait pointer-events-none select-none',
          activeLoadingClassName || 'opacity-95 shadow-[0_0_25px_rgba(59,130,246,0.6)]',
        ]
      )}
      {...props}
    >
      {renderContent()}
    </Link>
  );
}

export default TransitionLink;
