"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import { GraduationCap, Award, MapPin, BookOpen, School } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Tone = "blue" | "purple";

interface EducationEntry {
  period: string;
  level: string;
  title: string;
  school: string;
  location: string;
  score: string;
  description: string;
  focusLabel: string;
  subjects: string[];
  tone: Tone;
  images: { src: string; alt: string; caption: string }[];
}

// Chronological: school → higher secondary → college. The spiral grows outward in this order.
const EDUCATION: EducationEntry[] = [
  {
    period: "2008 - 2018",
    level: "Secondary School",
    title: "Class X - General Sciences & Mathematics",
    school: "Army Public School, Bengdubi",
    location: "Bengdubi, India",
    score: "Percentage: 89.8%",
    description:
      "Gained fundamental knowledge across various subjects with a focus on core sciences and mathematics. Graduated with high academic distinction and built a strong base for future technical studies.",
    focusLabel: "Core Subjects",
    subjects: ["Core Mathematics", "General Sciences", "Information Technology", "English", "Social Sciences"],
    tone: "blue",
    images: [
      { src: "/education/edu-school-1.webp", alt: "Foundational Education & Schooling", caption: "🎓 Academic Foundation & Discipline" },
      { src: "/education/edu-school-2.webp", alt: "Learning library and core study", caption: "📖 Learning & Core Science Exploration" },
    ],
  },
  {
    period: "2018 - 2020",
    level: "Higher Secondary",
    title: "Class XII - Science & Mathematics",
    school: "Army Public School, Bengdubi",
    location: "Bengdubi, India",
    score: "Percentage: 76.5%",
    description:
      "Focused on Science and Mathematics (PCM). Developed a strong analytical mindset, structured problem-solving skills, and deep curiosity for computing foundations.",
    focusLabel: "Focus Disciplines",
    subjects: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science", "Logical Reasoning"],
    tone: "purple",
    images: [
      { src: "/education/edu-highschool-1.webp", alt: "Analytical study and mathematics", caption: "📐 Mathematics & Scientific Inquiry" },
      { src: "/education/edu-highschool-2.webp", alt: "Analytical workspace and scientific research", caption: "📚 Analytical Foundations & Problem Solving" },
    ],
  },
  {
    period: "2020 - 2024",
    level: "Under Graduation",
    title: "Bachelor of Technology in Information Technology",
    school: "Siliguri Institute of Technology",
    location: "Siliguri, India",
    score: "CGPA: 9.18 / 10",
    description:
      "Specialized in Information Technology. Built comprehensive foundational knowledge in algorithms, data structures, and modern software engineering principles, leading into full-stack web and systems engineering.",
    focusLabel: "Key Coursework & Domains",
    subjects: [
      "Data Structures & Algorithms",
      "Full Stack Development",
      "Database Management Systems",
      "Software Engineering",
      "Operating Systems",
      "Computer Networks",
    ],
    tone: "blue",
    images: [
      { src: "/education/edu-college-1.webp", alt: "Software Engineering and Modern Development Setup", caption: "💻 Software & Web Engineering Lab" },
      { src: "/education/edu-college-2.webp", alt: "Campus Technical Collaboration", caption: "🏛️ Campus & Technical Collaboration" },
    ],
  },
];

// Full class strings so Tailwind can see them.
const TONES: Record<Tone, { badge: string; icon: string; hoverBorder: string; pillHover: string; text: string }> = {
  blue: {
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    icon: "text-blue-400",
    hoverBorder: "hover:border-blue-500/40",
    pillHover: "hover:border-blue-500/30",
    text: "text-blue-400",
  },
  purple: {
    badge: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    icon: "text-purple-400",
    hoverBorder: "hover:border-purple-500/40",
    pillHover: "hover:border-purple-500/30",
    text: "text-purple-400",
  },
};

/* ------------------------------------------------------------------ */
/* Helix geometry                                                      */
/* ------------------------------------------------------------------ */

/**
 * A helix wound round a vertical cylinder, seen side-on: x = cx + R·sin θ, depth = cos θ.
 * θ is pinned at each entry's anchor so the line meets the cylinder's edge on that entry's
 * text side, and winds 2½ turns between entries.
 *
 * The line is cut into short pieces whose width and brightness follow depth smoothly
 * (thin and dim round the back, thick and bright in front), which is what makes it read as
 * a cylinder without a hard seam at the edges. Pieces use opaque colours pre-mixed with the
 * page background, so their round caps overlap invisibly, and they are drawn back-to-front
 * so front strands cover back ones where they cross.
 */
interface Helix {
  width: number;
  height: number;
  cx: number;
  radius: number;
  /** Whole helix as one path, for the faint undrawn track. */
  track: string;
  /** Short pieces sorted back-to-front. */
  pieces: HelixPiece[];
  nodes: { x: number; y: number; side: Side }[];
  thetaAt: (y: number) => number;
}

type Side = -1 | 1;

interface HelixPiece {
  d: string;
  /** Core stroke. */
  width: number;
  color: string;
  /** Soft wider stroke under the core; only on the near side. */
  haloWidth: number;
  haloColor: string;
  depth: number;
}

/** Page background the line colours are pre-mixed with (see globals.css --bg-primary). */
const BG: [number, number, number] = [10, 10, 10];
/** Line colour down the helix: blue → violet → blue. */
const LINE_STOPS: { at: number; rgb: [number, number, number] }[] = [
  { at: 0, rgb: [59, 130, 246] },
  { at: 0.55, rgb: [139, 92, 246] },
  { at: 1, rgb: [59, 130, 246] },
];

function lineColorAt(f: number): [number, number, number] {
  for (let i = 1; i < LINE_STOPS.length; i++) {
    const a = LINE_STOPS[i - 1];
    const b = LINE_STOPS[i];
    if (f <= b.at) {
      const t = (f - a.at) / (b.at - a.at);
      return [0, 1, 2].map((k) => a.rgb[k] + (b.rgb[k] - a.rgb[k]) * t) as [number, number, number];
    }
  }
  return LINE_STOPS[LINE_STOPS.length - 1].rgb;
}

/** Opaque colour equivalent to `rgb` at `alpha` over the page background. */
function overBg(rgb: [number, number, number], alpha: number) {
  const c = rgb.map((v, k) => Math.round(BG[k] + (v - BG[k]) * alpha));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/** Radians of turn per piece: small enough that width/brightness steps are invisible. */
const PIECE_TURN = 0.12;

/** Distance from a row's top to its anchor (the middle of the period heading). */
const ANCHOR_OFFSET = 18;
/** Where the drawing head sits in the viewport, as a fraction from the top. */
const HEAD_VIEWPORT = 0.6;

function buildHelix(width: number, height: number, anchors: number[], sides: Side[]): Helix {
  const radius = Math.max(width / 2 - 10, 6);
  const cx = width / 2;

  // θ at each anchor: sin θ = +1 (right edge) or −1 (left edge).
  const knotTheta: number[] = [];
  anchors.forEach((_, i) => {
    if (i === 0) knotTheta.push(sides[0] > 0 ? Math.PI / 2 : (3 * Math.PI) / 2);
    else knotTheta.push(knotTheta[i - 1] + (sides[i] === sides[i - 1] ? 4 * Math.PI : 5 * Math.PI));
  });

  // Average pitch (px per radian) extends the helix above the first anchor and below the last.
  let pitch = 40;
  if (anchors.length > 1) {
    const span = anchors[anchors.length - 1] - anchors[0];
    pitch = span / (knotTheta[knotTheta.length - 1] - knotTheta[0]);
  }
  const ys = [0, ...anchors, height];
  const ts = [knotTheta[0] - anchors[0] / pitch, ...knotTheta, knotTheta[knotTheta.length - 1] + (height - anchors[anchors.length - 1]) / pitch];

  const thetaAt = (y: number) => {
    if (y <= ys[0]) return ts[0];
    for (let i = 1; i < ys.length; i++) {
      if (y <= ys[i]) {
        const t = (y - ys[i - 1]) / (ys[i] - ys[i - 1] || 1);
        return ts[i - 1] + (ts[i] - ts[i - 1]) * t;
      }
    }
    return ts[ts.length - 1];
  };

  let track = "";
  const pieces: HelixPiece[] = [];
  let piecePts: string[] = [];
  let pieceTheta = 0;
  let pieceY = 0;

  const closePiece = (endTheta: number, endY: number) => {
    if (piecePts.length < 2) return;
    const depth = Math.cos((pieceTheta + endTheta) / 2); // −1 back … 1 front
    const near = (depth + 1) / 2; // 0 back … 1 front
    const rgb = lineColorAt(((pieceY + endY) / 2) / (height || 1));
    pieces.push({
      d: `M${piecePts.join(" L")}`,
      width: 1 + 1.9 * near,
      color: overBg(rgb, 0.22 + 0.78 * Math.pow(near, 1.3)),
      haloWidth: 9 * near,
      haloColor: overBg(rgb, 0.17 * near * near),
      depth,
    });
  };

  const step = 2;
  for (let y = 0; y <= height + step; y += step) {
    const yy = Math.min(y, height);
    const theta = thetaAt(yy);
    const pt = `${(cx + radius * Math.sin(theta)).toFixed(1)} ${yy.toFixed(1)}`;
    track += track ? ` L${pt}` : `M${pt}`;

    if (piecePts.length === 0) {
      pieceTheta = theta;
      pieceY = yy;
    }
    piecePts.push(pt);
    if (Math.abs(theta - pieceTheta) >= PIECE_TURN || yy >= height) {
      closePiece(theta, yy);
      // Next piece starts where this one ended so they join.
      piecePts = [pt];
      pieceTheta = theta;
      pieceY = yy;
    }
    if (yy >= height) break;
  }
  pieces.sort((a, b) => a.depth - b.depth);

  return {
    width,
    height,
    cx,
    radius,
    track,
    pieces,
    nodes: anchors.map((y, i) => ({ x: cx + radius * sides[i], y, side: sides[i] })),
    thetaAt,
  };
}

/** Text goes on alternating sides, starting left; the helix meets each entry on its text side. */
const sideOf = (index: number): Side => (index % 2 === 0 ? -1 : 1);

/* ------------------------------------------------------------------ */
/* Orbit reveal                                                        */
/* ------------------------------------------------------------------ */

/** How far round the cylinder a block starts (degrees) before it orbits to the front. */
const ORBIT_START = 78;

/**
 * Rotates its content in around the helix's vertical axis as the row scrolls up to the
 * drawing head: it starts behind the cylinder, nearly edge-on, and swings round to face
 * the viewer. Scroll-linked, so it runs backwards when scrolling up.
 *
 * Geometry lives in CSS so it can change per breakpoint:
 *   --ox    transform-origin x = the helix axis, measured from this block's left edge
 *   --sign  +1 when the block sits right of the axis, −1 when left
 * The motion value only drives --turn (ORBIT_START deg behind → 0deg facing front).
 */
function OrbitBlock({
  progress,
  className,
  children,
}: {
  progress: MotionValue<number>;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const turn = useTransform(progress, (p) => `${(1 - Math.min(Math.max(p, 0), 1)) * ORBIT_START}deg`);
  // Stays faint while it's round the back, then brightens as it comes forward.
  const opacity = useTransform(progress, [0, 0.45, 1], [0, 0.25, 1]);

  return (
    <motion.div
      className={cn(
        "min-w-0 [transform-origin:var(--ox)_50%] will-change-transform",
        !reduce && "[transform:rotateY(calc(var(--sign)*var(--turn)))]",
        className
      )}
      style={{ opacity, "--turn": reduce ? "0deg" : turn } as MotionStyle}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Entry pieces                                                        */
/* ------------------------------------------------------------------ */

function EntryText({ entry }: { entry: EducationEntry }) {
  const tone = TONES[entry.tone];

  return (
    <>
      <p className="mb-4 font-syncopate text-xl font-bold leading-8 tracking-wider text-neutral-300 md:text-2xl">{entry.period}</p>

      <div
        className={cn(
          "rounded-2xl border border-white/10 bg-neutral-900/70 p-4 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-colors duration-300 sm:p-6",
          tone.hoverBorder
        )}
      >
        <span className={cn("mb-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold", tone.badge)}>
          <GraduationCap className="h-3.5 w-3.5" /> {entry.level}
        </span>
        <h3 className="text-xl font-bold tracking-wide text-white md:text-2xl">{entry.title}</h3>
        <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-neutral-400 md:text-base">
          <School className={cn("h-4 w-4 shrink-0", tone.icon)} />
          {entry.school}
        </p>

        <div className="mb-4 mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
            <Award className="h-3.5 w-3.5" /> {entry.score}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
            <MapPin className="h-3.5 w-3.5 text-neutral-400" /> {entry.location}
          </span>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-neutral-300 md:text-base">{entry.description}</p>

        <div>
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            <BookOpen className={cn("h-3.5 w-3.5", tone.icon)} /> {entry.focusLabel}
          </div>
          <div className="flex flex-wrap gap-2">
            {entry.subjects.map((subject) => (
              <span
                key={subject}
                className={cn(
                  "rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-neutral-300 transition-colors hover:text-white",
                  tone.pillHover
                )}
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/** One photo; the second trails the first so they arrive one after the other. */
function MediaTile({
  img,
  index,
  progress,
  className,
}: {
  img: EducationEntry["images"][number];
  index: number;
  progress: MotionValue<number>;
  className?: string;
}) {
  const lag = index * 0.18;
  const opacity = useTransform(progress, [0.15 + lag, 0.75 + lag], [0, 1]);
  const scale = useTransform(progress, [0.15 + lag, 1], [1.12, 1]);

  return (
    <motion.div
      style={{ opacity }}
      className={cn("group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10", className)}
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
      <div className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-md">{img.caption}</div>
    </motion.div>
  );
}

function EntryMedia({ entry, side, progress }: { entry: EducationEntry; side: Side; progress: MotionValue<number> }) {
  return (
    // Desktop: two photos staggered into a loose column, the first leaning away from the helix.
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:flex-col lg:gap-5">
      {entry.images.map((img, i) => (
        <MediaTile
          key={img.src}
          img={img}
          index={i}
          progress={progress}
          className={cn("lg:w-[86%]", (i === 0) === (side < 0) ? "lg:self-end" : "lg:self-start")}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Helix drawing                                                       */
/* ------------------------------------------------------------------ */

function HelixGraphic({ helix, progress, reached }: { helix: Helix; progress: MotionValue<number>; reached: number }) {
  const helixRef = useRef(helix);
  useEffect(() => {
    helixRef.current = helix;
  }, [helix]);

  const headY = useTransform(progress, (p) => p * helixRef.current.height);
  const headTheta = useTransform(headY, (y) => helixRef.current.thetaAt(y));
  const headX = useTransform(headTheta, (t) => helixRef.current.cx + helixRef.current.radius * Math.sin(t));
  // Bigger and brighter on the near side of the cylinder, smaller behind it.
  const headR = useTransform(headTheta, (t) => 3.5 + 1.5 * Math.cos(t));
  const headOpacity = useTransform(headTheta, (t) => 0.55 + 0.45 * Math.cos(t));
  const haloR = useTransform(headR, (r) => r * 3);

  const { width, height, track, pieces, nodes } = helix;
  const clipId = "edu-helix-reveal";

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden="true">
      <defs>
        {/* Reveals the drawn helix top-to-bottom, down to the head */}
        <clipPath id={clipId}>
          <motion.rect x={-40} y={-4} width={width + 80} height={headY} />
        </clipPath>
      </defs>

      {/* Undrawn track: uniform and faint, so it has no seams to hide */}
      <path d={track} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1} strokeLinecap="round" />

      {/* Drawn helix, back pieces first. All halos go down before any core, so a piece's
          halo never paints over the end of its neighbour's core. */}
      <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {pieces.map((piece, i) =>
          piece.haloWidth > 3 ? <path key={`h${i}`} d={piece.d} stroke={piece.haloColor} strokeWidth={piece.haloWidth} /> : null
        )}
        {pieces.map((piece, i) => (
          <path key={`c${i}`} d={piece.d} stroke={piece.color} strokeWidth={piece.width} />
        ))}
      </g>

      {/* Entry nodes, with a connector out to the text (desktop only) */}
      {nodes.map((node, i) => {
        const lit = i < reached;
        const edge = node.side < 0 ? -12 : width + 12;
        return (
          <g key={i}>
            <line
              x1={node.x}
              y1={node.y}
              x2={edge}
              y2={node.y}
              className="hidden transition-[stroke-dashoffset,stroke] duration-700 ease-out lg:block"
              stroke={lit ? "rgba(96,165,250,0.6)" : "rgba(255,255,255,0.08)"}
              strokeWidth={1}
              strokeDasharray={Math.abs(edge - node.x)}
              strokeDashoffset={lit ? 0 : Math.abs(edge - node.x)}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={8}
              fill="#0a0a0a"
              strokeWidth={1.5}
              className={cn("transition-[stroke] duration-500", lit ? "stroke-blue-400" : "stroke-neutral-700")}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={3.5}
              className={cn("transition-[fill] duration-500", lit ? "fill-white" : "fill-neutral-700")}
            />
          </g>
        );
      })}

      {/* Drawing head */}
      <motion.circle cx={headX} cy={headY} r={haloR} fill="rgba(96,165,250,0.16)" style={{ opacity: headOpacity }} />
      <motion.circle cx={headX} cy={headY} r={headR} fill="#fff" style={{ opacity: headOpacity }} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

const HEAD_OFFSET = `${HEAD_VIEWPORT * 100}%`;

/**
 * One stage: text on `side`, photos opposite. Both orbit in around the helix axis,
 * text first, finishing as the drawing head reaches the row.
 */
function HelixRow({ entry, index, rowRef }: { entry: EducationEntry; index: number; rowRef: (el: HTMLLIElement | null) => void }) {
  const side = sideOf(index);
  const localRef = useRef<HTMLLIElement>(null);

  const { scrollYProgress: textProgress } = useScroll({
    target: localRef,
    offset: ["start 100%", `start ${HEAD_OFFSET}`],
  });
  const { scrollYProgress: mediaProgress } = useScroll({
    target: localRef,
    offset: ["start 90%", `start ${HEAD_VIEWPORT * 100 - 15}%`],
  });

  return (
    <li
      ref={(el) => {
        localRef.current = el;
        rowRef(el);
      }}
      className="relative pl-14 [perspective:1600px] lg:grid lg:grid-cols-[minmax(0,1fr)_var(--rail)_minmax(0,1fr)] lg:items-center lg:pl-0"
    >
      <OrbitBlock
        progress={textProgress}
        className={cn(
          // Mobile: right of a 40px rail whose axis is 36px left of this block.
          "[--ox:-36px] [--sign:1] lg:row-start-1 lg:self-start",
          side < 0
            ? "lg:col-start-1 lg:[--ox:calc(100%_+_var(--rail)/2)] lg:[--sign:-1]"
            : "lg:col-start-3 lg:[--ox:calc(var(--rail)/-2)] lg:[--sign:1]"
        )}
      >
        <EntryText entry={entry} />
      </OrbitBlock>

      <OrbitBlock
        progress={mediaProgress}
        className={cn(
          "mt-4 [--ox:-36px] [--sign:1] lg:row-start-1 lg:mt-0",
          side < 0
            ? "lg:col-start-3 lg:pl-6 lg:[--ox:calc(var(--rail)/-2)] lg:[--sign:1]"
            : "lg:col-start-1 lg:pr-6 lg:[--ox:calc(100%_+_var(--rail)/2)] lg:[--sign:-1]"
        )}
      >
        <EntryMedia entry={entry} side={side} progress={mediaProgress} />
      </OrbitBlock>
    </li>
  );
}

function HelixJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [helix, setHelix] = useState<Helix | null>(null);
  const [reached, setReached] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [`start ${HEAD_OFFSET}`, `end ${HEAD_OFFSET}`],
  });

  // Nodes light up as the head passes them (and dim again above it).
  const updateReached = (p: number, h: Helix | null) => {
    if (!h) return;
    const y = p * h.height;
    setReached(h.nodes.filter((n) => y >= n.y - 2).length);
  };
  useMotionValueEvent(scrollYProgress, "change", (p) => updateReached(p, helix));

  // Measure rows and rebuild the helix whenever the layout changes size.
  useEffect(() => {
    const container = containerRef.current;
    const rail = railRef.current;
    if (!container || !rail) return;

    const measure = () => {
      const top = container.getBoundingClientRect().top;
      const anchors = rowRefs.current.map((row) => (row ? row.getBoundingClientRect().top - top + ANCHOR_OFFSET : 0));
      const next = buildHelix(
        rail.offsetWidth,
        container.offsetHeight,
        anchors,
        EDUCATION.map((_, i) => sideOf(i))
      );
      setHelix(next);
      updateReached(scrollYProgress.get(), next);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [scrollYProgress]);

  return (
    // --rail is the helix column width; the orbit maths in HelixRow reads it too.
    <div ref={containerRef} className="relative lg:[--rail:260px] xl:[--rail:360px]">
      {/* Helix rail: a thin column on the left below lg, the centre column on lg+.
          Above the rows so the front of the helix passes over blocks still orbiting round the back. */}
      <div
        ref={railRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 lg:left-1/2 lg:w-[var(--rail)] lg:-translate-x-1/2"
      >
        {helix && <HelixGraphic helix={helix} progress={scrollYProgress} reached={reached} />}
      </div>

      <ol className="space-y-24 pb-8 lg:space-y-36">
        {EDUCATION.map((entry, i) => (
          <HelixRow
            key={entry.period}
            entry={entry}
            index={i}
            rowRef={(el) => {
              rowRefs.current[i] = el;
            }}
          />
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function EducationTimeline() {
  return (
    <section id="education" className="relative w-full overflow-x-clip py-16 md:py-24">
      <div className="container">
        <div className="mb-10 text-center md:mb-16">
          <h2 className="section-title">
            Education <span className="gradient-text">Journey</span>
          </h2>
          <p className="mx-auto -mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 md:-mt-6 md:text-base">
            A chronicle of my academic foundation, schooling, and engineering milestones.
          </p>
        </div>

        <HelixJourney />
      </div>
    </section>
  );
}
