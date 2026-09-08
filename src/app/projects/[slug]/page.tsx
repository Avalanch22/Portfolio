import React from 'react';
import Link from 'next/link';
import TransitionLink, { LoadingSpinner } from '@/components/ui/transition-link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PROJECTS_DATA, ALL_PROJECTS } from '@/lib/projects-data';
import ProjectMilestoneFlow from '@/components/ui/project-milestone-flow';
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiCode,
  FiLayers,
  FiCpu,
  FiDatabase,
  FiCheckCircle,
  FiZap,
  FiShield,
  FiAlertTriangle,
  FiBarChart2,
  FiFileText,
  FiGitBranch,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA[slug];

  if (!project) {
    return {
      title: 'Project Not Found | Bishal Das',
    };
  }

  return {
    title: `${project.name} | Technical Architecture & Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS_DATA[slug];

  if (!project) {
    notFound();
  }

  // Find next project for footer navigation
  const currentIndex = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = ALL_PROJECTS[(currentIndex + 1) % ALL_PROJECTS.length];
  const prevProject = ALL_PROJECTS[(currentIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];

  return (
    <main className="min-h-screen bg-[#090a0f] text-white pb-28 selection:bg-blue-500/30 selection:text-blue-200">
      {/* Ambient background light orbs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-[600px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* 1. Project Header Container */}
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <header className="relative mb-12 sm:mb-16">
          {/* Top breadcrumb bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <TransitionLink
              href="/#projects"
              loadingContent={
                <span className="inline-flex items-center gap-2 text-white">
                  <LoadingSpinner className="w-3.5 h-3.5 text-blue-400" />
                  <span>Returning to Projects...</span>
                </span>
              }
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-neutral-400 hover:text-white transition-colors group bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md"
            >
              <FiArrowLeft className="group-hover:-translate-x-1 transition-transform text-blue-400" />
              <span>Back to All Projects</span>
            </TransitionLink>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 backdrop-blur-md">
                Project 0{project.id} of 0{ALL_PROJECTS.length}
              </span>
              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-4 py-2 rounded-full bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 hover:text-white transition-all backdrop-blur-md"
                >
                  <FaGithub /> GitHub Repo <FiExternalLink className="text-[10px]" />
                </Link>
              )}
            </div>
          </div>

          {/* Category Pill */}
          {project.category && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              {project.category}
            </div>
          )}

          {/* Project Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-syncopate uppercase tracking-tight leading-tight">
            {project.name}
          </h1>

          {/* Project Tagline / Description */}
          <p className="max-w-3xl text-sm sm:text-base md:text-lg mt-4 sm:mt-6 text-neutral-300 font-light leading-relaxed">
            {project.tagline}
          </p>
        </header>
      </div>

      {/* 2. FlowArt 30° Angular Storytelling Sequence */}
      <ProjectMilestoneFlow items={project.spiralItems} projectName={project.name} />

      {/* 3. Deep Dive Technical Content Container */}
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {project.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl border border-white/10 bg-neutral-950/50 backdrop-blur-md hover:border-blue-500/40 transition-colors"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                {metric.label}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-syncopate mb-1.5">
                {metric.value}
              </div>
              <div className="text-xs text-neutral-400 leading-snug">
                {metric.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Executive Summary & Value Proposition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-3xl border border-white/10 bg-neutral-950/50 backdrop-blur-md">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-400 mb-3 font-semibold">
              <FiFileText /> System Overview
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Core System Purpose</h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-white/10 bg-neutral-950/50 backdrop-blur-md">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-400 mb-3 font-semibold">
              <FiZap /> Engineering Value
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Value Proposition</h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              {project.valueProposition}
            </p>
          </div>
        </div>

        {/* Key Capabilities & Features */}
        <div className="mb-20">
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold block mb-1">
              Technical Modules
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white font-syncopate uppercase">
              Key Capabilities & <span className="gradient-text">Features</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.keyFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl border border-white/10 bg-neutral-950/50 hover:bg-neutral-900/60 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                    {getFeatureIcon(feat.iconName)}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {feat.title}
                  </h4>
                  <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-light">
                    {feat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {feat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Architecture Deep Dive */}
        <div className="mb-20">
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold block mb-1">
              Internal Architecture
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white font-syncopate uppercase">
              System Architecture & <span className="gradient-text">Data Flow</span>
            </h3>
          </div>

          <div className="space-y-6">
            {project.architecture.map((arch, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl border border-white/10 bg-neutral-950/60 backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
                    ARCH 0{idx + 1}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-white">
                    {arch.title}
                  </h4>
                </div>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-5 font-light">
                  {arch.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                  {arch.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 font-mono">
                      <FiCheckCircle className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Matrix */}
        <div className="mb-20">
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold block mb-1">
              Stack Dependencies
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white font-syncopate uppercase">
              Complete Tech <span className="gradient-text">Stack</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.techStack.map((stack, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-white/10 bg-neutral-950/50 backdrop-blur-md"
              >
                <div className="text-xs font-mono uppercase text-blue-400 tracking-wider font-semibold mb-3 flex items-center gap-2">
                  <FiLayers /> {stack.category}
                </div>
                <ul className="space-y-2">
                  {stack.technologies.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm font-mono text-neutral-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Navigation & Repository Action */}
        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <TransitionLink
            href={`/projects/${prevProject.slug}`}
            loadingContent={
              <span className="flex items-center gap-2 text-white font-mono">
                <LoadingSpinner className="w-3.5 h-3.5 text-blue-400" />
                <span>Loading {prevProject.name}...</span>
              </span>
            }
            className="flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors group px-3 py-1.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span>Prev: {prevProject.name}</span>
          </TransitionLink>

          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:shadow-[0_0_35px_rgba(37,99,235,0.7)] transition-all hover:scale-105"
          >
            <FaGithub className="text-base" />
            <span>View Source Code on GitHub</span>
            <FiExternalLink />
          </Link>

          <TransitionLink
            href={`/projects/${nextProject.slug}`}
            loadingContent={
              <span className="flex items-center gap-2 text-white font-mono">
                <span>Loading {nextProject.name}...</span>
                <LoadingSpinner className="w-3.5 h-3.5 text-blue-400" />
              </span>
            }
            className="flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors group px-3 py-1.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
          >
            <span>Next: {nextProject.name}</span>
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </TransitionLink>
        </div>
      </div>
    </main>
  );
}

function getFeatureIcon(iconName: string) {
  switch (iconName) {
    case 'Code':
      return <FiCode size={20} />;
    case 'Sync':
      return <FiZap size={20} />;
    case 'Edit3':
      return <FiFileText size={20} />;
    case 'ShieldAlert':
      return <FiShield size={20} />;
    case 'FileText':
      return <FiFileText size={20} />;
    case 'Database':
      return <FiDatabase size={20} />;
    case 'TrendingDown':
      return <FiBarChart2 size={20} />;
    case 'Cpu':
      return <FiCpu size={20} />;
    case 'AlertTriangle':
      return <FiAlertTriangle size={20} />;
    case 'Trash2':
      return <FiShield size={20} />;
    case 'Sliders':
      return <FiLayers size={20} />;
    case 'Layers':
      return <FiLayers size={20} />;
    case 'Zap':
      return <FiZap size={20} />;
    case 'BarChart2':
      return <FiBarChart2 size={20} />;
    case 'Grid':
      return <FiLayers size={20} />;
    case 'Compass':
      return <FiGitBranch size={20} />;
    case 'FileSearch':
      return <FiFileText size={20} />;
    case 'History':
      return <FiCheckCircle size={20} />;
    default:
      return <FiCode size={20} />;
  }
}
