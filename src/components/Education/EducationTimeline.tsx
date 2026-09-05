"use client";

import React from "react";
import Image from "next/image";
import { Timeline } from "@/components/ui/timeline";
import { GraduationCap, Award, MapPin, BookOpen, School } from "lucide-react";

export default function EducationTimeline() {
  // Chronological order from Class X to College
  const educationData = [
    {
      title: "2008 - 2018",
      content: (
        <div className="space-y-6">
          {/* Main Card */}
          <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 hover:border-blue-500/40 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
                  <GraduationCap className="w-3.5 h-3.5" /> Secondary School
                </span>
                <h4 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                  Class X - General Sciences & Mathematics
                </h4>
                <p className="text-neutral-400 font-medium flex items-center gap-2 mt-1.5 text-sm md:text-base">
                  <School className="w-4 h-4 text-blue-400 shrink-0" />
                  Army Public School, Bengdubi
                </p>
              </div>

              {/* Meta tags */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <Award className="w-3.5 h-3.5" /> Percentage: 89.8%
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-300 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" /> Bengdubi, India
                </span>
              </div>
            </div>

            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-5">
              Gained fundamental knowledge across various subjects with a focus on core sciences and mathematics. Graduated with high academic distinction and built a strong base for future technical studies.
            </p>

            {/* Coursework Pills */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Core Subjects
              </div>
              <div className="flex flex-wrap gap-2">
                {["Core Mathematics", "General Sciences", "Information Technology", "English", "Social Sciences"].map((subject) => (
                  <span
                    key={subject}
                    className="px-2.5 py-1 rounded-lg text-xs bg-white/5 border border-white/10 text-neutral-300 hover:border-blue-500/30 hover:text-white transition-colors"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery visual grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop"
                alt="Foundational Education & Schooling"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                🎓 Academic Foundation & Discipline
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop"
                alt="Learning library and core study"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                📖 Learning & Core Science Exploration
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2018 - 2020",
      content: (
        <div className="space-y-6">
          {/* Main Card */}
          <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 hover:border-purple-500/40 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-3">
                  <GraduationCap className="w-3.5 h-3.5" /> Higher Secondary
                </span>
                <h4 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                  Class XII - Science & Mathematics
                </h4>
                <p className="text-neutral-400 font-medium flex items-center gap-2 mt-1.5 text-sm md:text-base">
                  <School className="w-4 h-4 text-purple-400 shrink-0" />
                  Army Public School, Bengdubi
                </p>
              </div>

              {/* Meta tags */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <Award className="w-3.5 h-3.5" /> Percentage: 76.5%
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-300 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" /> Bengdubi, India
                </span>
              </div>
            </div>

            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-5">
              Focused on Science and Mathematics (PCM). Developed a strong analytical mindset, structured problem-solving skills, and deep curiosity for computing foundations.
            </p>

            {/* Coursework Pills */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                <BookOpen className="w-3.5 h-3.5 text-purple-400" /> Focus Disciplines
              </div>
              <div className="flex flex-wrap gap-2">
                {["Advanced Mathematics", "Physics", "Chemistry", "Computer Science", "Logical Reasoning"].map((subject) => (
                  <span
                    key={subject}
                    className="px-2.5 py-1 rounded-lg text-xs bg-white/5 border border-white/10 text-neutral-300 hover:border-purple-500/30 hover:text-white transition-colors"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery visual grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop"
                alt="Analytical study and mathematics"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                📐 Mathematics & Scientific Inquiry
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop"
                alt="Analytical workspace and scientific research"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                📚 Analytical Foundations & Problem Solving
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2020 - 2024",
      content: (
        <div className="space-y-6">
          {/* Main Card */}
          <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 hover:border-blue-500/40 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
                  <GraduationCap className="w-3.5 h-3.5" /> Under Graduation
                </span>
                <h4 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                  Bachelor of Technology in Information Technology
                </h4>
                <p className="text-neutral-400 font-medium flex items-center gap-2 mt-1.5 text-sm md:text-base">
                  <School className="w-4 h-4 text-blue-400 shrink-0" />
                  Siliguri Institute of Technology
                </p>
              </div>

              {/* Meta tags */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <Award className="w-3.5 h-3.5" /> CGPA: 9.18 / 10
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-300 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" /> Siliguri, India
                </span>
              </div>
            </div>

            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-5">
              Specialized in Information Technology. Built comprehensive foundational knowledge in algorithms, data structures, and modern software engineering principles, leading into full-stack web and systems engineering.
            </p>

            {/* Coursework Pills */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Key Coursework & Domains
              </div>
              <div className="flex flex-wrap gap-2">
                {["Data Structures & Algorithms", "Full Stack Development", "Database Management Systems", "Software Engineering", "Operating Systems", "Computer Networks"].map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 rounded-lg text-xs bg-white/5 border border-white/10 text-neutral-300 hover:border-blue-500/30 hover:text-white transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery visual grid matching the Aceternity demo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop"
                alt="Software Engineering and Modern Development Setup"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                💻 Software & Web Engineering Lab
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 group aspect-[16/10] sm:aspect-auto sm:h-44 lg:h-56">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
                alt="Campus Technical Collaboration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">
                🏛️ Campus & Technical Collaboration
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="education" className="w-full py-16 md:py-24 relative">
      <div className="container">
        <div className="text-center mb-8 md:mb-14">
          <h2 className="section-title">Education <span className="gradient-text">Journey</span></h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed -mt-4 md:-mt-6">
            A chronicle of my academic foundation, schooling, and engineering milestones.
          </p>
        </div>

        <Timeline data={educationData} />
      </div>
    </section>
  );
}
