'use client';

import { ZoomParallax, type ZoomParallaxItem } from '@/components/ui/zoom-parallax';
import { SpaceParallax, type ProjectItem } from '@/components/ui/space-parallax';

export default function Projects() {
  const parallaxImages: ZoomParallaxItem[] = [
    {
      src: '/projects/project1.png',
      alt: 'Sphere Analytics Platform',
      title: 'Sphere Analytics',
      category: 'Data Intelligence',
    },
    {
      src: '/projects/project2.png',
      alt: 'Velour E-Commerce Storefront',
      title: 'Velour E-Commerce',
      category: 'Full Stack & Payments',
    },
    {
      src: '/projects/project3.png',
      alt: 'Code Annotator Developer Productivity Tool',
      title: 'Code Annotator',
      category: 'Developer Tools',
    },
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1280&h=720&fit=crop&q=80',
      alt: 'Real-Time Interactive Telemetry Dashboard',
      title: 'Real-Time Telemetry',
      category: 'D3 & Visualization',
    },
    {
      src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1280&h=720&fit=crop&q=80',
      alt: 'Creative Web & UI Motion Systems',
      title: 'Creative UI Engineering',
      category: 'Design Systems',
    },
    {
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1280&h=720&fit=crop&q=80',
      alt: 'Fintech Cloud Platform Architecture',
      title: 'Fintech Cloud Platform',
      category: 'Microservices & APIs',
    },
    {
      src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1280&h=720&fit=crop&q=80',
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
      image: '/projects/project1.png',
      link: '#',
      github: '#'
    },
    {
      id: 2,
      name: 'Velour E-Commerce',
      description: 'A high-performance online storefront featuring an integrated payment gateway, smooth cart functionality, and headless CMS support.',
      tech: ['Next.js', 'Stripe', 'Framer Motion', 'Sanity'],
      image: '/projects/project2.png',
      link: '#',
      github: '#'
    },
    {
      id: 3,
      name: 'Code Annotator',
      description: 'A developer productivity tool providing line-by-line code explanations via a VS Code-like interface. Features drag-and-drop file support and advanced syntax highlighting.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Monaco Editor'],
      image: '/projects/project3.png',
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
