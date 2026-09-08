'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, GraduationCap, Code, FolderGit2, Mail } from 'lucide-react';
import { CircleMenu, CircleMenuItem } from '@/components/ui/circle-menu';

const navItems: CircleMenuItem[] = [
  {
    label: 'About',
    icon: <User size={18} />,
    href: '#about'
  },
  {
    label: 'Education',
    icon: <GraduationCap size={18} />,
    href: '#education'
  },
  {
    label: 'Skills',
    icon: <Code size={18} />,
    href: '#skills'
  },
  {
    label: 'Projects',
    icon: <FolderGit2 size={18} />,
    href: '#projects'
  },
  {
    label: 'Contact',
    icon: <Mail size={18} />,
    href: '#contact'
  }
];

export default function Navbar() {
  const pathname = usePathname();

  // Hide Navbar completely on project details pages
  if (pathname?.startsWith('/projects')) {
    return null;
  }

  const handleScrollToTop = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <header className="fixed -top-1 left-0 w-full h-[84px] z-[1000] pointer-events-none transition-all duration-300">
      {/* Seamless background with subtle blur, overshooting top edge to eliminate any subpixel gap */}
      <div
        className="absolute -top-10 left-0 right-0 h-[150px] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #0a0a0a 0%, #0a0a0a 50px, rgba(10, 10, 10, 0.85) 90px, rgba(10, 10, 10, 0.3) 120px, transparent 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          maskImage: 'linear-gradient(to bottom, black 0%, black 80px, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80px, transparent 100%)'
        }}
      />

      {/* Main Row matching .container alignment of other sections */}
      <div className="container relative z-10 h-full flex items-center justify-between pointer-events-auto">
        {/* Brand Logo - Authentic Website Aesthetic */}
        <Link
          href="/"
          onClick={handleScrollToTop}
          className="font-syncopate text-xl sm:text-[1.6rem] font-bold text-white inline-flex items-center group transition-all duration-300 select-none tracking-tight"
        >
          <span>B.</span>
          <span className="text-blue-500 inline-block ml-0.5 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:text-blue-400 group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.85)]">
            DAS
          </span>
        </Link>

        {/* Top-Right Corner Radial Circle Menu */}
        <div className="relative flex items-center">
          <CircleMenu
            items={navItems}
            mode="corner"
            radius={165}
          />
        </div>
      </div>
    </header>
  );
}
