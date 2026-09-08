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
    <header className="fixed top-0 left-0 w-full h-20 z-[1000] pointer-events-none transition-all duration-300">
      {/* Seamless background with subtle blur and gentle bottom fade into the hero */}
      <div
        className="absolute inset-0 h-[100px] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(10, 10, 10, 0.8) 0%, rgba(10, 10, 10, 0.35) 65%, transparent 100%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)'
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
