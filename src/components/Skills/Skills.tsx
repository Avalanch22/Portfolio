'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './Skills.module.css';
import { SKILLS, tintOf, type Skill } from './skills-data';

/*
 * Skills showcase. One skill at a time sits on a stage as a large icon tile; picking another
 * swaps it: the current tile tilts up and out through the top while the next rises in from
 * below with a small overshoot, the backdrop washes into the new skill's colour and its name
 * slides past, huge, behind the stage. The tile idles on a slow float over its reflection,
 * leans towards a mouse pointer, and a light sweep crosses it each time it lands.
 * Stepping backwards (prev / ←) runs the same motion mirrored.
 */

/* ------------------------------------------------------------------ */
/* Data helpers                                                        */
/* ------------------------------------------------------------------ */

/** Every skill in picker order, for prev/next stepping across categories. */
const FLAT = SKILLS.flatMap((group, cat) => group.techs.map((_, idx) => ({ cat, idx })));
const flatIndex = (cat: number, idx: number) => FLAT.findIndex((f) => f.cat === cat && f.idx === idx);
const pad = (n: number) => String(n).padStart(2, '0');
/** The category with the most skills; its invisible copy fixes the picker's height. */
const LARGEST_GROUP = SKILLS.reduce((a, b) => (b.techs.length > a.techs.length ? b : a));
const mix = (color: string, pct: number, other = 'transparent') => `color-mix(in oklab, ${color} ${pct}%, ${other})`;

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_BACK = [0.34, 1.56, 0.64, 1] as const;

/** `custom` is the direction: 1 forwards (out the top, in from below), −1 mirrored. */
function useSwapVariants() {
  const reduce = useReducedMotion();
  const fade = (duration: number): Variants => ({
    enter: { opacity: 0 },
    center: { opacity: 1, transition: { duration } },
    exit: { opacity: 0, transition: { duration } },
  });
  if (reduce) return { tile: fade(0.2), word: fade(0.2), reflection: fade(0.2), reduce };

  const tile: Variants = {
    enter: (d: number) => ({ y: `${130 * d}%`, rotate: 9 * d, opacity: 0 }),
    center: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        y: { duration: 0.7, ease: EASE_BACK, delay: 0.06 },
        rotate: { duration: 0.7, ease: EASE_BACK, delay: 0.06 },
        opacity: { duration: 0.3, delay: 0.06 },
      },
    },
    exit: (d: number) => ({ y: `${-130 * d}%`, rotate: -7 * d, opacity: 0, transition: { duration: 0.45, ease: 'easeIn' } }),
  };
  const word: Variants = {
    enter: (d: number) => ({ y: `${70 * d}%`, opacity: 0 }),
    center: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE_OUT, delay: 0.1 } },
    exit: (d: number) => ({ y: `${-70 * d}%`, opacity: 0, transition: { duration: 0.55, ease: 'easeIn' } }),
  };
  // The reflection doesn't fly; it fades out fast and back in once the new tile has landed.
  const reflection: Variants = {
    enter: { opacity: 0 },
    center: { opacity: 1, transition: { duration: 0.6, delay: 0.45 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  };
  return { tile, word, reflection, reduce };
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

/** The app-icon style tile: tinted glass squircle, brand icon, optional light sweep. */
function SkillTile({ skill, sheen = true }: { skill: Skill; sheen?: boolean }) {
  const tint = tintOf(skill);
  const { Icon } = skill;
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[30%] border border-white/15"
      style={{
        background: `linear-gradient(150deg, ${mix(tint, 30, '#17191f')}, #0d0e12 72%)`,
        boxShadow: `0 0 90px -10px ${mix(tint, 50)}, 0 30px 60px -24px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.12)`,
      }}
    >
      {/* Top highlight, like light on glass */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.09] to-transparent" />
      <Icon aria-hidden="true" className="absolute inset-0 m-auto h-[50%] w-[50%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]" style={{ color: skill.color }} />
      {sheen && <span aria-hidden="true" className={styles.sheen} />}
    </div>
  );
}

function SkillStage({
  skill,
  dir,
  tiltX,
  tiltY,
  stageRef,
  onStep,
  className,
}: {
  skill: Skill;
  dir: number;
  tiltX: MotionValue<number>;
  tiltY: MotionValue<number>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  onStep: (d: 1 | -1) => void;
  className?: string;
}) {
  const { tile, reflection } = useSwapVariants();
  const rotateY = useTransform(tiltX, (v) => v * 12);
  const rotateX = useTransform(tiltY, (v) => -v * 7);
  const floorX = useTransform(tiltX, (v) => `${-v * 8}%`);

  return (
    // Horizontal swipe on touch steps through skills; touch-action keeps vertical scrolling native.
    <motion.div
      ref={stageRef}
      aria-hidden="true"
      onPanEnd={(_, info) => {
        const { x, y } = info.offset;
        if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) onStep(x < 0 ? 1 : -1);
      }}
      className={cn(
        'relative mx-auto aspect-square w-full max-w-[260px] touch-pan-y select-none [perspective:1100px] sm:max-w-[340px] lg:max-w-[460px]',
        className
      )}
    >
      {/* Floor shadow */}
      <motion.div className="absolute left-[27%] right-[27%] top-[67%] h-[8%]" style={{ x: floorX }}>
        <div className={styles.floor} />
      </motion.div>

      {/* Reflection */}
      <div className="absolute left-1/2 top-[65%] aspect-square w-[44%] -translate-x-1/2 opacity-20">
        <div className={styles.floatReverse}>
          <div className="grid h-full">
            <AnimatePresence initial={false}>
              <motion.div
                key={skill.name}
                variants={reflection}
                initial="enter"
                animate="center"
                exit="exit"
                className={cn('[grid-area:1/1]', styles.reflection)}
              >
                <SkillTile skill={skill} sheen={false} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Tile: tilt → float → swap */}
      <motion.div className="absolute inset-0" style={{ rotateX, rotateY }}>
        <div className="absolute left-1/2 top-[42%] aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2">
          <div className={styles.float}>
            <div className="grid h-full">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={skill.name}
                  custom={dir}
                  variants={tile}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="[grid-area:1/1]"
                >
                  <SkillTile skill={skill} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Eyebrow, name, project pill and description. Also rendered invisibly as a height sizer. */
function InfoText({
  skill,
  eyebrow,
  dir = 1,
  line,
  className,
}: {
  skill: Skill;
  eyebrow: React.ReactNode;
  dir?: number;
  /** Entrance variants for each line; omitted for the invisible sizer copies. */
  line?: Variants;
  className?: string;
}) {
  const tint = tintOf(skill);
  return (
    <div className={className}>
      <motion.p custom={dir} variants={line} className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-500">
        {eyebrow}
      </motion.p>
      <motion.h3
        custom={dir}
        variants={line}
        className="mt-4 break-words font-syncopate text-2xl font-bold uppercase leading-tight text-white sm:text-3xl xl:text-4xl"
      >
        {skill.name}
      </motion.h3>
      <motion.p
        custom={dir}
        variants={line}
        className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
        style={{ borderColor: mix(tint, 40), background: mix(tint, 10), color: mix(tint, 55, '#ffffff') }}
      >
        <span className="shrink-0 text-neutral-400">Used in</span>
        <span className="truncate">{skill.project}</span>
      </motion.p>
      <motion.p custom={dir} variants={line} className="mt-5 text-sm leading-relaxed text-neutral-300 md:text-base">
        {skill.description}
      </motion.p>
    </div>
  );
}

/** Every skill, for the info sizer. */
const ALL_SKILLS = SKILLS.flatMap((g) => g.techs);

function SkillInfo({
  skill,
  cat,
  idx,
  dir,
  onStep,
  className,
}: {
  skill: Skill;
  cat: number;
  idx: number;
  dir: number;
  onStep: (d: 1 | -1) => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const group = SKILLS[cat];

  const container: Variants = {
    enter: {},
    center: { transition: { staggerChildren: reduce ? 0 : 0.05, delayChildren: reduce ? 0 : 0.1 } },
    exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.15 } },
  };
  const line: Variants = reduce
    ? { enter: { opacity: 0 }, center: { opacity: 1, transition: { duration: 0.2 } } }
    : {
        enter: (d: number) => ({ opacity: 0, y: 12 * d }),
        center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
      };

  return (
    <div className={cn('flex min-w-0 flex-col', className)}>
      {/* Every skill's text is laid out invisibly in the same grid cell, so the cell is always
          as tall as the longest one at the current width and nothing below it moves when the
          skill changes. */}
      <div className="grid">
        {ALL_SKILLS.map((s) => (
          <InfoText key={s.name} skill={s} eyebrow={"\u00a0"} className="invisible [grid-area:1/1]" />
        ))}
        <div aria-live="polite" className="[grid-area:1/1]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div key={skill.name} custom={dir} variants={container} initial="enter" animate="center" exit="exit">
              <InfoText
                skill={skill}
                dir={dir}
                line={line}
                eyebrow={
                  <>
                    {group.category} <span className="text-neutral-700">·</span>{' '}
                    <span className="tabular-nums text-neutral-300">{pad(idx + 1)}</span> / {pad(group.techs.length)}
                  </>
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => onStep(d)}
            aria-label={d < 0 ? 'Previous skill' : 'Next skill'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c10]"
          >
            {d < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        ))}
        <span className="ml-1 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          <span className="tabular-nums text-neutral-300">{pad(flatIndex(cat, idx) + 1)}</span> / {pad(FLAT.length)}
          <span className="hidden lg:inline"> · ← → to browse</span>
          <span className="lg:hidden"> · swipe the icon</span>
        </span>
      </div>
    </div>
  );
}

const PICKER_GRID = 'grid grid-cols-5 gap-2 sm:grid-cols-9 lg:grid-cols-4 xl:grid-cols-5';

function SkillPicker({
  cat,
  idx,
  onSelect,
  className,
}: {
  cat: number;
  idx: number;
  onSelect: (cat: number, idx: number) => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const group = SKILLS[cat];

  return (
    <div className={cn('min-w-0', className)}>
      <div role="tablist" aria-label="Skill categories" className="grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-black/20 p-1">
        {SKILLS.map((g, i) => {
          const selected = i === cat;
          return (
            <button
              key={g.category}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="skills-picker-panel"
              onClick={() => !selected && onSelect(i, 0)}
              className={cn(
                'relative min-h-11 rounded-xl px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70',
                selected ? 'text-white' : 'text-neutral-500 hover:text-neutral-200'
              )}
            >
              {selected && (
                <motion.span
                  layoutId="skills-tab"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.08]"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">{g.short}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid">
      {/* Invisible copy of the largest category fixes the panel height across tabs. */}
      <div aria-hidden="true" className={cn('invisible [grid-area:1/1]', PICKER_GRID)}>
        {LARGEST_GROUP.techs.map((t) => (
          <span key={t.name} className="aspect-square" />
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={group.category}
          id="skills-picker-panel"
          role="tabpanel"
          aria-label={group.category}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          className={cn('self-start [grid-area:1/1]', PICKER_GRID)}
        >
          {group.techs.map((tech, i) => {
            const selected = i === idx;
            const tint = tintOf(tech);
            const { Icon } = tech;
            return (
              <button
                key={tech.name}
                type="button"
                aria-pressed={selected}
                aria-label={tech.name}
                title={tech.name}
                onClick={() => !selected && onSelect(cat, i)}
                className={cn(
                  'group flex aspect-square items-center justify-center rounded-xl border transition-[transform,border-color,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70',
                  selected ? 'border-transparent' : 'border-white/10 bg-white/[0.03] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]'
                )}
                style={selected ? { background: mix(tint, 16), boxShadow: `inset 0 0 0 1.5px ${mix(tint, 75)}, 0 0 24px -6px ${mix(tint, 60)}` } : undefined}
              >
                <Icon
                  aria-hidden="true"
                  className={cn('h-6 w-6 transition-[filter,opacity] duration-200', !selected && 'opacity-60 grayscale-[60%] group-hover:opacity-100 group-hover:grayscale-0')}
                  style={{ color: tech.color }}
                />
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Skills() {
  const [sel, setSel] = useState({ cat: 0, idx: 0, dir: 1 });
  const [inView, setInView] = useState(false);
  const { word } = useSwapVariants();
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);

  const skill = SKILLS[sel.cat].techs[sel.idx];
  const tint = tintOf(skill);

  const select = (cat: number, idx: number) => {
    setSel((prev) => {
      if (prev.cat === cat && prev.idx === idx) return prev;
      const dir = flatIndex(cat, idx) >= flatIndex(prev.cat, prev.idx) ? 1 : -1;
      return { cat, idx, dir };
    });
  };
  const step = (d: 1 | -1) => {
    setSel((prev) => {
      const next = FLAT[(flatIndex(prev.cat, prev.idx) + d + FLAT.length) % FLAT.length];
      return { cat: next.cat, idx: next.idx, dir: d };
    });
  };

  // Pause the idle float while the section is off-screen.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  // Pointer tilt (mouse/pen only): springs feed the stage rotation, the floor shadow and the glow.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const tiltY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  // The glow drifts with the tilt via transform only (no repaint of the backdrop).
  const glowX = useTransform(tiltX, (v) => `${v * 14}%`);
  const glowY = useTransform(tiltY, (v) => `${v * 10}%`);
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || (e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
    const { clientX, clientY } = e;
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const r = stageRef.current?.getBoundingClientRect();
      if (!r) return;
      pointerX.set(Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1)));
      pointerY.set(Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1)));
    });
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // ← / → step through skills while focus is anywhere inside the showcase.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <h2 className="section-title">
          My <span className="gradient-text">Skills</span>
        </h2>

        <motion.div
          ref={cardRef}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onKeyDown={onKeyDown}
          className={cn('relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0c10]', !inView && styles.paused)}
        >
          {/* Backdrop: colour wash + the skill's name, huge, behind the stage */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <AnimatePresence initial={false}>
              <motion.div
                key={skill.name}
                className={styles.wash}
                style={{ '--t': tint } as React.CSSProperties}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.2 : 0.8 }}
              >
                <motion.div className={styles.glow} style={{ x: glowX, y: glowY }} />
              </motion.div>
            </AnimatePresence>
            {/* Each word is its own full-width layer that centres itself, so the outgoing and
                incoming words never share (and resize) a box: no sideways jump on change. */}
            <AnimatePresence initial={false} custom={sel.dir}>
              <motion.div
                key={skill.name}
                custom={sel.dir}
                variants={word}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-x-0 top-[100px] flex justify-center sm:top-[150px] lg:top-[38%]"
              >
                <span
                  className="shrink-0 whitespace-nowrap font-syncopate text-[clamp(2.25rem,9vw,7.5rem)] font-bold uppercase leading-none tracking-tight"
                  style={{ color: mix(tint, 22) }}
                >
                  {skill.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="grid items-center gap-6 p-4 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,0.95fr)] lg:gap-6 lg:p-12 xl:gap-10">
            <SkillStage
              skill={skill}
              dir={sel.dir}
              tiltX={tiltX}
              tiltY={tiltY}
              stageRef={stageRef}
              onStep={step}
              className="lg:col-start-2 lg:row-start-1"
            />
            <SkillInfo
              skill={skill}
              cat={sel.cat}
              idx={sel.idx}
              dir={sel.dir}
              onStep={step}
              className="lg:col-start-1 lg:row-start-1"
            />
            <SkillPicker cat={sel.cat} idx={sel.idx} onSelect={select} className="lg:col-start-3 lg:row-start-1" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
