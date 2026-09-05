'use client';

import { ZoomParallax, type ZoomParallaxItem } from '@/components/ui/zoom-parallax';
import { SpaceParallax, type ProjectItem } from '@/components/ui/space-parallax';

export default function Projects() {
  const parallaxImages: ZoomParallaxItem[] = [
    {
      src: '/projects/project1.webp',
      alt: 'Sphere Analytics Platform',
      title: 'Sphere Analytics',
      category: 'Data Intelligence',
    },
    {
      src: '/projects/project2.webp',
      alt: 'Velour E-Commerce Storefront',
      title: 'Velour E-Commerce',
      category: 'Full Stack & Payments',
    },
    {
      src: '/projects/project3.webp',
      alt: 'Code Annotator Developer Productivity Tool',
      title: 'Code Annotator',
      category: 'Developer Tools',
    },
    {
      src: '/projects/project4.webp',
      alt: 'Real-Time Interactive Telemetry Dashboard',
      title: 'Real-Time Telemetry',
      category: 'D3 & Visualization',
    },
    {
      src: '/projects/project5.webp',
      alt: 'Creative Web & UI Motion Systems',
      title: 'Creative UI Engineering',
      category: 'Design Systems',
    },
    {
      src: '/projects/project6.webp',
      alt: 'Fintech Cloud Platform Architecture',
      title: 'Fintech Cloud Platform',
      category: 'Microservices & APIs',
    },
    {
      src: '/projects/project7.webp',
      alt: 'Distributed Systems & Cloud Ops',
      title: 'Systems & Cloud Ops',
      category: 'Next.js & Edge Runtime',
    },
  ];

  const projectsData: ProjectItem[] = [
    {
      id: 1,
      name: 'Sphere Analytics',
      description: 'A real-time data visualization platform with interactive charts, a dark mode theme, and customizable widget layouts for business intelligence.',
      tech: ['React', 'D3.js', 'Next.js', 'Tailwind CSS'],
      image: '/projects/project1.webp',
      link: '#',
      github: '#'
    },
    {
      id: 2,
      name: 'Velour E-Commerce',
      description: 'A high-performance online storefront featuring an integrated payment gateway, smooth cart functionality, and headless CMS support.',
      tech: ['Next.js', 'Stripe', 'Framer Motion', 'Sanity'],
      image: '/projects/project2.webp',
      link: '#',
      github: '#'
    },
    {
      id: 3,
      name: 'Code Annotator',
      description: 'A developer productivity tool providing line-by-line code explanations via a VS Code-like interface. Features drag-and-drop file support and advanced syntax highlighting.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Monaco Editor'],
      image: '/projects/project3.webp',
      link: '#',
      github: '#'
    }
  ];

  return (
    <section id="projects" className="w-full bg-[#0a0a0a]">
      {/* Section Header */}
      <div className="container pt-20 pb-8 text-center">
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed -mt-4 md:-mt-6">
          Explore a 3D visual journey through my latest builds, followed by interactive deep dives into production architecture.
        </p>
      </div>

      {/* 1. 3D Zoom Parallax Gallery */}
      <ZoomParallax images={parallaxImages} />

      {/* 2. Space Parallax Showcase for the 3 Actual Projects */}
      <SpaceParallax projects={projectsData} />
    </section>
  );
}
