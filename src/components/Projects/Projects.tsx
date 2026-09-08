'use client';

import { ZoomParallax, type ZoomParallaxItem } from '@/components/ui/zoom-parallax';
import { SpaceParallax, type ProjectItem } from '@/components/ui/space-parallax';
import { FiCode, FiZap, FiCheckCircle } from 'react-icons/fi';

export default function Projects() {
  const parallaxImages: ZoomParallaxItem[] = [
    {
      src: '/projects/code-annotator.webp',
      alt: 'Code Annotator Developer Productivity Platform',
      title: 'Code Annotator',
      category: 'Developer Productivity',
    },
    {
      src: '/projects/the-delhi-effect.webp',
      alt: 'The Delhi Effect - Predictive Valuation & NGT Ban Intelligence',
      title: 'The Delhi Effect',
      category: 'ML & Regulatory Analytics',
    },
    {
      src: '/projects/sentiscope.webp',
      alt: 'SentiScope Sentiment Intelligence & Model Benchmarking Platform',
      title: 'SentiScope',
      category: 'NLP & Machine Learning',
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
      slug: 'code-annotator',
      name: 'Code Annotator',
      description:
        'A specialized developer productivity platform combining the Monaco Editor (VS Code engine) with a block-aligned TipTap rich-text annotation system. Features bidirectional scroll synchronization, coordinate-mapped line highlights, conflict/overlap resolution, and transactional PostgreSQL persistence via Prisma 7.',
      tech: ['Next.js 16', 'React 19', 'Monaco Editor', 'TipTap (ProseMirror)', 'TypeScript', 'Prisma 7', 'PostgreSQL (JSONB)', 'Tailwind CSS v4'],
      image: '/projects/code-annotator.webp',
      link: 'https://github.com/Avalanch22/code_annotator.git',
      github: 'https://github.com/Avalanch22/code_annotator.git',
      badge: {
        icon: <FiCode className="text-amber-400" />,
        text: 'Monaco Editor • TipTap Engine',
        border: 'border-amber-500/40',
        glow: 'bg-amber-500/20',
      },
    },
    {
      id: 2,
      slug: 'the-delhi-effect',
      name: 'The Delhi Effect',
      description:
        'An end-to-end machine learning platform predicting used car valuations across Indian markets while modeling regulatory depreciation cliffs under the National Green Tribunal (NGT) 10-year diesel / 15-year petrol vehicle ban in Delhi NCR. Features automated feature engineering, scrap classification, and an optimized XGBoost gradient-boosted regression engine.',
      tech: ['Python', 'XGBoost', 'Scikit-Learn', 'Streamlit', 'Pandas', 'SHAP', 'NumPy', 'Joblib'],
      image: '/projects/the-delhi-effect.webp',
      link: 'https://github.com/Avalanch22/The-Delhi-Effect.git',
      github: 'https://github.com/Avalanch22/The-Delhi-Effect.git',
      badge: {
        icon: <FiZap className="text-emerald-400" />,
        text: 'XGBoost Regressor • NGT Ban Logic',
        border: 'border-emerald-500/40',
        glow: 'bg-emerald-500/20',
      },
    },
    {
      id: 3,
      slug: 'sentiscope',
      name: 'SentiScope',
      description:
        'A full-stack NLP sentiment classification platform evaluating 50,000 IMDB reviews with real-time text inference and interactive model benchmarking. Combines a high-throughput FastAPI backend with a reactive React 18 dashboard to compare 5 classical classifiers (Linear SVC, Logistic Regression, Naive Bayes, Random Forest, Decision Tree) across precision, recall, and confusion matrices.',
      tech: ['React 18', 'FastAPI', 'Python', 'Scikit-Learn', 'NLTK', 'Recharts', 'Vite', 'Uvicorn'],
      image: '/projects/sentiscope.webp',
      link: 'https://github.com/Avalanch22/Sentimental_analysis.git',
      github: 'https://github.com/Avalanch22/Sentimental_analysis.git',
      badge: {
        icon: <FiCheckCircle className="text-purple-400" />,
        text: 'FastAPI • 5 ML Classifiers • NLTK',
        border: 'border-purple-500/40',
        glow: 'bg-purple-500/20',
      },
    },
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
