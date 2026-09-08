'use client';

import React from 'react';
import Image from 'next/image';
import { FlowArt, FlowSection } from '@/components/ui/flow-art';
import { FiLayers, FiCheckCircle, FiArrowDown } from 'react-icons/fi';

export interface MilestoneItem {
  id?: string | number;
  src: string;
  alt?: string;
  title: string;
  badge?: string;
  description: string;
  highlights?: string[];
  technicalSpec?: string;
}

export interface ProjectMilestoneFlowProps {
  items: MilestoneItem[];
  projectName?: string;
}

export function ProjectMilestoneFlow({ items, projectName }: ProjectMilestoneFlowProps) {
  const total = items.length;

  return (
    <FlowArt className="w-full relative z-10" aria-label={`${projectName || 'Project'} Architecture Story`}>
      {items.map((item, idx) => (
        <FlowSection
          key={item.id ?? idx}
          className="bg-[#090a0f] border-t border-white/10 shadow-[0_-25px_60px_rgba(0,0,0,0.95)]"
          aria-label={`Milestone ${idx + 1}: ${item.title}`}
        >
          {/* 1. HEAD OF SLIDE: Full Image Showcase instead of slide header */}
          <div className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-950/60 border border-white/10 shadow-2xl flex flex-col shrink-0">
            {/* Top Bar for Milestone Meta */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-3.5 border-b border-white/10 bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  Milestone 0{idx + 1} of 0{total}
                </span>
                {item.badge && (
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {Array.from({ length: total }).map((_, dotIdx) => (
                  <div
                    key={dotIdx}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      dotIdx === idx
                        ? 'bg-blue-400 scale-125'
                        : dotIdx < idx
                        ? 'bg-white/50'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Whole Image Display */}
            <div className="relative w-full h-[65vh] sm:h-[75vh] md:h-[80vh] flex items-center justify-center p-2 sm:p-4 bg-black/20">
              <Image
                src={item.src}
                alt={item.alt ?? item.title}
                fill
                unoptimized
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                sizes="100vw"
                className="object-contain object-center transition-transform duration-500 hover:scale-[1.01]"
              />
            </div>
          </div>

          {/* 2. BODY OF SLIDE: Rich Architectural Narrative (Scroll down within slide to read) */}
          <div className="w-full pt-4 pb-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left Column (8 cols): Title, Description, and Highlights */}
              <div className="lg:col-span-8 text-left space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold flex items-center gap-1.5 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/30">
                    <FiLayers /> Core Capability
                  </span>
                  {item.technicalSpec && (
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                      {item.technicalSpec}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white font-syncopate uppercase tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="text-neutral-300 text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-4xl">
                  {item.description}
                </p>

                {/* 3 Architectural Highlight Bullets */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {item.highlights.map((hl, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs font-mono text-neutral-300 bg-white/[0.03] border border-white/10 p-3 rounded-xl backdrop-blur-sm"
                      >
                        <FiCheckCircle className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column (4 cols): Architectural Status Card & Scroll Cue */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Architecture Status
                  </div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <FiCheckCircle className="text-emerald-400" />
                    <span>Production Verified</span>
                  </div>
                </div>

                {item.technicalSpec && (
                  <div className="pt-2.5 border-t border-white/10">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
                      Engine Telemetry
                    </div>
                    <div className="text-xs font-mono text-blue-300 leading-snug">
                      {item.technicalSpec}
                    </div>
                  </div>
                )}

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>
                    {idx < total - 1 ? 'Scroll for next milestone' : 'Scroll for system metrics'}
                  </span>
                  <FiArrowDown className="text-blue-400 animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </FlowSection>
      ))}
    </FlowArt>
  );
}

export default ProjectMilestoneFlow;
