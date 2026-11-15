// Server component: reads the full project data on the server and only passes
// the card-level fields down to the client parallax components.
import { ZoomParallax, type ZoomParallaxItem } from '@/components/ui/zoom-parallax';
import { SpaceParallax, type ProjectItem } from '@/components/ui/space-parallax';
import { FiCode, FiZap, FiCheckCircle } from 'react-icons/fi';
import { ALL_PROJECTS, type ProjectBadgeIcon } from '@/lib/projects-data';

const BADGE_ICONS: Record<ProjectBadgeIcon, typeof FiCode> = {
  Code: FiCode,
  Zap: FiZap,
  CheckCircle: FiCheckCircle,
};

// Decorative gallery filler — not real projects, so not part of projects-data.
const GALLERY_FILLER: ZoomParallaxItem[] = [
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

export default function Projects() {
  const parallaxImages: ZoomParallaxItem[] = [
    ...ALL_PROJECTS.map((p) => ({
      src: p.heroImage,
      alt: p.card.imageAlt,
      title: p.name,
      category: p.card.galleryCategory,
    })),
    ...GALLERY_FILLER,
  ];

  const projectsData: ProjectItem[] = ALL_PROJECTS.map((p) => {
    const Icon = BADGE_ICONS[p.card.badge.iconName];
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      description: p.card.description,
      tech: p.card.tech,
      image: p.heroImage,
      link: p.github,
      github: p.github,
      badge: {
        icon: <Icon className={p.accentColor.text} />,
        text: p.card.badge.text,
        border: p.accentColor.border,
        glow: p.card.badge.iconBg,
      },
    };
  });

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

      {/* 2. Space Parallax Showcase for the actual projects */}
      <SpaceParallax projects={projectsData} />
    </section>
  );
}
