'use client';

import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiExternalLink, FiCode, FiZap, FiCheckCircle } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';

export interface ProjectItem {
  id: number | string;
  name: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  github: string;
}

export interface SpaceParallaxProps {
  projects: ProjectItem[];
}

export function SpaceParallax({ projects }: SpaceParallaxProps) {
  return (
    <div className="relative w-full text-white pt-10 pb-24 overflow-hidden">
      {/* Background ambient cosmic light orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 left-1/3 w-[600px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container">
        {/* Animated Project Showcase Cards */}
        <div className="space-y-32 md:space-y-48">
          {projects.map((project, idx) => (
            <AnimatedProjectCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>

        {/* Project Directory Section */}
        <div id="project-directory" className="mt-36 pt-16 border-t border-white/10 relative">
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ ease: 'easeInOut', duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold flex items-center gap-2 justify-center md:justify-start">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                Comprehensive Index
              </span>
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase text-white font-syncopate mt-2">
                Project <span className="gradient-text">Directory</span>
              </h3>
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-md text-center md:text-right">
              Live engineering deployments with source code repositories and technical architecture specifications.
            </p>
          </motion.div>

          <div className="space-y-4">
            {projects.map((project, idx) => (
              <ProjectDirectoryRow key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const floatingBadges = [
  {
    icon: <FiZap className="text-blue-400" />,
    text: 'Real-Time D3 Engine • 60 FPS',
    border: 'border-blue-500/40',
    glow: 'bg-blue-500/20',
  },
  {
    icon: <FiCheckCircle className="text-purple-400" />,
    text: 'Stripe Payments • Sanity CMS',
    border: 'border-purple-500/40',
    glow: 'bg-purple-500/20',
  },
  {
    icon: <FiCode className="text-cyan-400" />,
    text: 'Monaco AST • VS Code Core',
    border: 'border-cyan-500/40',
    glow: 'bg-cyan-500/20',
  },
];

const AnimatedProjectCard = ({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [15, -15]);

  // 3D Perspective Tilt on Mouse Move
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  // Cursor spotlight coordinates
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;

    x.set(xPct);
    y.set(yPct);
    setSpotlight({ x: mouseX, y: mouseY, active: true });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setSpotlight({ x: 0, y: 0, active: false });
  };

  const isOdd = index % 2 === 1;
  const badgeData = floatingBadges[index % floatingBadges.length];

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full"
    >
      {/* Giant animated watermark number behind the card */}
      <motion.div
        style={{ y: textY }}
        className={`absolute -top-14 md:-top-20 ${
          isOdd ? 'left-0 md:left-4' : 'right-0 md:right-4'
        } text-7xl sm:text-9xl md:text-[160px] font-black font-syncopate text-white/[0.04] select-none pointer-events-none tracking-tighter`}
      >
        0{index + 1}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* 3D Interactive Project Visual Showcase */}
        <motion.div
          style={{ y: imageY }}
          className={`lg:col-span-7 ${isOdd ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative perspective-[1000px] group cursor-pointer"
          >
            {/* 1. Animated Rotating Conic Border Beam */}
            <div className="absolute -inset-[2px] rounded-3xl overflow-hidden p-[2px] -z-10 pointer-events-none">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                className="w-[250%] h-[250%] -top-[75%] -left-[75%] absolute bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(59,130,246,0.85)_340deg,rgba(147,51,234,0.85)_360deg)]"
              />
            </div>

            {/* 2. Pulsing Ambient Neon Aura */}
            <motion.div
              animate={{
                scale: [1, 1.06, 1],
                opacity: [0.25, 0.45, 0.25],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-4 bg-gradient-to-r from-blue-600/30 via-indigo-500/25 to-purple-600/30 rounded-3xl blur-2xl -z-20"
            />

            {/* 3. Main Project Showcase Window */}
            <div className="relative aspect-[16/10] min-h-[260px] sm:min-h-[340px] md:min-h-[420px] w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/90 shadow-[0_25px_60px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              {/* Interactive cursor spotlight */}
              {spotlight.active && (
                <div
                  className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-30"
                  style={{
                    background: `radial-gradient(450px circle at ${spotlight.x}px ${spotlight.y}px, rgba(59, 130, 246, 0.22), transparent 80%)`,
                  }}
                />
              )}

              {/* Laser Scanning Line Animation */}
              <motion.div
                animate={{ y: ['-100%', '300%'] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: 'easeInOut',
                }}
                className="absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent pointer-events-none z-20"
              />

              {/* Cyber aesthetic corner accents */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-blue-400/80 z-20 transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-blue-400" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-blue-400/80 z-20 transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-blue-400" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-purple-400/80 z-20 transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-purple-400" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-purple-400/80 z-20 transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-purple-400" />

              {/* Screenshot with scale & depth */}
              <div style={{ transform: 'translateZ(24px)' }} className="absolute inset-0">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Film gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none z-10" />

              {/* Top project index pill */}
              <div className="absolute top-4 left-4 z-20">
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-neutral-950/85 text-blue-400 border border-blue-500/30 backdrop-blur-md shadow-lg flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  PROJ 0{index + 1}
                </span>
              </div>

              {/* Hover HUD banner */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="text-[11px] font-mono uppercase tracking-widest text-white/90 bg-black/70 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  Interactive 3D Preview
                </span>
                <span className="text-xs font-mono text-blue-400 flex items-center gap-1 drop-shadow">
                  Launch <FiExternalLink />
                </span>
              </div>
            </div>

            {/* 4. Floating Feature Metric Chip */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.4,
              }}
              className={`absolute -bottom-4 ${
                isOdd ? 'left-2 sm:-left-5' : 'right-2 sm:-right-5'
              } bg-neutral-900/95 backdrop-blur-xl border ${badgeData.border} px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-30 flex items-center gap-2 sm:gap-2.5 pointer-events-none max-w-[90%]`}
            >
              <div className={`p-1.5 rounded-lg ${badgeData.glow}`}>
                {badgeData.icon}
              </div>
              <span className="text-xs font-mono text-white font-semibold">
                {badgeData.text}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Project Details Content */}
        <motion.div
          style={{ y: textY }}
          className={`lg:col-span-5 ${isOdd ? 'lg:order-1' : 'lg:order-2'} flex flex-col justify-center`}
        >
          {/* Live Status Pill with glowing radar beacon */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
              Live Production
            </span>
          </div>

          {/* Project Title */}
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight leading-tight group">
            {project.name}
          </h3>

          {/* Project Description */}
          <p className="text-neutral-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-light">
            {project.description}
          </p>

          {/* Tech stack badge pills with interactive hover pop */}
          <div className="mb-8">
            <span className="text-[11px] uppercase tracking-wider font-mono text-neutral-400 block mb-2.5 flex items-center gap-1.5">
              <FiCode className="text-blue-400" /> Architecture & Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-blue-500/15 border border-white/10 hover:border-blue-500/40 text-neutral-300 hover:text-white font-mono transition-all duration-200 hover:scale-105 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Animated Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={project.link}
              className="relative group/btn overflow-hidden flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:shadow-[0_0_35px_rgba(59,130,246,0.85)] hover:scale-[1.03] transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
              <span>Live Demo</span>
              <FiArrowRight className="text-base group-hover/btn:translate-x-1.5 transition-transform duration-300" />
            </Link>

            <Link
              href={project.github}
              className="group/code flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 hover:border-white/40 text-neutral-200 hover:text-white font-semibold text-sm transition-all duration-300 backdrop-blur-md hover:scale-[1.03]"
            >
              <FaGithub className="text-base group-hover/code:rotate-12 transition-transform duration-300" />
              <span>Source Code</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ProjectDirectoryRow = ({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ ease: 'easeInOut', duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl border border-white/10 bg-neutral-950/40 hover:bg-neutral-900/60 p-6 md:p-8 transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_10px_30px_rgba(59,130,246,0.1)] flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      {/* Left blue accent indicator on hover */}
      <div className="absolute left-0 top-3 bottom-3 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3 mb-2.5">
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/20">
            0{index + 1}
          </span>
          <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors group-hover:translate-x-1 duration-300">
            {project.name}
          </h4>
          <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Verified
          </span>
        </div>

        <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-0.5 rounded-md bg-white/5 text-neutral-300 border border-white/10 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0 pt-2 md:pt-0">
        <Link
          href={project.github}
          className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 transition-colors"
        >
          <FaGithub className="text-sm" /> CODE
        </Link>
        <Link
          href={project.link}
          className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_20px_rgba(37,99,235,0.7)] transition-all"
        >
          <span>EXPLORE</span>
          <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
