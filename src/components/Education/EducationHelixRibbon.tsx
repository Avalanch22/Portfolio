"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Award, GraduationCap, MapPin, School } from "lucide-react";
import { type EducationEntry, TONE_HEX, formatPeriod } from "./education-data";

/**
 * EducationHelixRibbon — the whole Education section, told as one pinned scroll story.
 *
 * The headline lands letter by letter beside a small photo; scrolling pulls its two lines apart
 * while a ribbon of the education photos, bent round a helix, rises into view. From then on the
 * ribbon turns continuously with the scroll — never stopping, but easing off whenever an entry's
 * two photos face the viewer — and that entry's details reveal line by line beside it (below it
 * on narrow screens). The entry in focus lights up on the ribbon while the others dim, so the
 * text always reads against its own photos. The last entry stays put as the section scrolls away.
 *
 * Text is flat and crisp; only the photos are in 3D. Reduced motion: the ribbon holds still and
 * the entries crossfade. One rAF loop drives everything (transform / opacity / filter only) and
 * sleeps while the section is off screen.
 */

export interface EducationHelixRibbonProps {
  entries: EducationEntry[];
  /** First line of the headline; its first word sets the indent of line two. */
  lineOne?: string;
  lineTwo?: string;
  portrait: { src: string; alt: string };
  count?: string;
  bio?: string;
  scrollHint?: string;
  /** Screen heights of scroll the story takes. */
  screens?: number;
}

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** 0 before a, 1 after b, linear between. */
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Scroll windows of the story, 0 to 1 over the pin. */
const PHASE = {
  bio: [0, 0.03],
  split: [0.02, 0.11],
  /** ribbon rises into place */
  enter: [0.01, 0.14],
  /** the entries share this span */
  chapters: [0.12, 1],
  /** text crossfade half-width around a chapter boundary, and the per-line stagger */
  fade: 0.035,
  stagger: 0.007,
} as const;

/**
 * How much the turn slows while an entry faces the viewer: the turn speed dips to (1 − LINGER)
 * of its average at each entry's centre and peaks between entries. Always > 0, so it never stops.
 */
const LINGER = 0.62;

/** Cards per helix turn, slices per card, a turn's rise in card heights, fixed tilt. */
const HELIX = { perTurn: 7, slices: 4, pitch: 1.3, tiltZ: -11, tiltX: -7 };

/** Photo cards repeated at each end (about 1.5 turns), so the spiral fills the screen. */
const PAD = 10;

/** Seconds-ish feel of the scroll smoothing (ms time constant). */
const SMOOTH_MS = 190;

const px = (v: number) => v.toFixed(2) + "px";

/** Cap height and line-box baseline of the headline face, as fractions of the font size. */
function measureFace(el: HTMLElement) {
  const fallback = { cap: 0.72, base: 0.9 };
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return fallback;
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
    const m = ctx.measureText("H");
    const asc = m.fontBoundingBoxAscent;
    const desc = m.fontBoundingBoxDescent;
    if (!m.actualBoundingBoxAscent || !asc) return fallback;
    // In a line-height: 1 box the content area is centred, so the baseline sits here.
    return { cap: m.actualBoundingBoxAscent / 100, base: ((100 - (asc + desc)) / 2 + asc) / 100 };
  } catch {
    return fallback;
  }
}

/** Photo cards top-down: padding, then each entry's two photos, then padding. */
function buildRibbon(entries: EducationEntry[]) {
  const core = entries.flatMap((e, ei) => e.images.slice(0, 2).map((img) => ({ src: img.src, entry: ei })));
  const n = core.length;
  return Array.from({ length: n + 2 * PAD }, (_, x) => core[(((x - PAD) % n) + n) % n]);
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const CSS = `
.ehr-root{position:relative;width:100%;isolation:isolate}
.ehr-stage{position:sticky;top:0;overflow:hidden;color:#f5f5f5;background:var(--bg-primary,#0a0a0a);--ehr-g:clamp(16px,2.2vw,32px);font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif}
.ehr-view{position:absolute;inset:0;perspective-origin:50% 50%}
.ehr-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.ehr-screw,.ehr-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
.ehr-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}
.ehr-line{position:absolute;left:0;top:0;margin:0;white-space:nowrap;font-family:var(--font-syncopate),sans-serif;font-weight:700;line-height:1;letter-spacing:-0.01em;text-transform:uppercase}
.ehr-line--accent{color:#60a5fa}
.ehr-ch{display:inline-block}
.ehr-port{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;background:#1c1c1c;border-radius:4px}
.ehr-root:not([data-ready=true]) .ehr-view,.ehr-root:not([data-ready=true]) .ehr-count,.ehr-root:not([data-ready=true]) .ehr-fade{visibility:hidden}
.ehr-root[data-ready=true] .ehr-ch{animation:ehr-rise .7s cubic-bezier(.2,.75,.2,1) both}
.ehr-root[data-ready=true] .ehr-port{animation:ehr-port .8s cubic-bezier(.2,.75,.2,1) .32s both}
.ehr-root[data-ready=true] .ehr-fade{animation:ehr-fade .7s ease-out .55s both}
.ehr-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--ehr-g)}
.ehr-bio{margin:0;max-width:26em;font-size:clamp(14px,1.2vw,18px);font-weight:500;line-height:1.35;color:#a3a3a3}
.ehr-micro{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;line-height:1;white-space:nowrap}
.ehr-hint{color:#a3a3a3}
.ehr-count{position:absolute;left:0;top:0;z-index:3;color:#60a5fa}

/* shade that keeps the ribbon's far side from crowding the text */
.ehr-shade{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0}
.ehr-root[data-layout=wide] .ehr-shade{background:linear-gradient(90deg,var(--bg-primary,#0a0a0a) 0%,var(--bg-primary,#0a0a0a) 34%,rgba(10,10,10,0) 56%)}
.ehr-root[data-layout=stack] .ehr-shade{background:linear-gradient(0deg,var(--bg-primary,#0a0a0a) 0%,var(--bg-primary,#0a0a0a) 40%,rgba(10,10,10,0) 58%)}

/* chapter text */
.ehr-text{position:absolute;z-index:4;left:0;top:0}
.ehr-chap{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:16px}
.ehr-root[data-layout=stack] .ehr-chap{justify-content:flex-end;gap:11px}
.ehr-ln{opacity:0;will-change:transform,opacity}
.ehr-rail{display:flex;align-items:center;gap:14px}
.ehr-bars{display:flex;gap:6px}
.ehr-bar{width:44px;height:2px;border-radius:2px;background:rgba(255,255,255,.14);overflow:hidden}
.ehr-bar i{display:block;height:100%;background:var(--tone);transform-origin:0 50%;transform:scaleX(0)}
.ehr-idx{color:var(--tone)}
.ehr-period{font-family:var(--font-syncopate),sans-serif;font-weight:700;font-size:clamp(30px,3.6vw,56px);line-height:1;letter-spacing:.01em;color:#fff;white-space:nowrap}
.ehr-level{display:inline-flex;align-items:center;gap:8px;padding:6px 13px;border-radius:999px;font-size:13px;font-weight:600;color:var(--tone);border:1px solid color-mix(in srgb,var(--tone) 35%,transparent);background:color-mix(in srgb,var(--tone) 10%,transparent)}
.ehr-title{margin:0;font-size:clamp(21px,2vw,32px);font-weight:700;line-height:1.2;color:#fff}
.ehr-meta{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:15px;color:#a3a3a3}
.ehr-meta span{display:inline-flex;align-items:center;gap:7px}
.ehr-meta svg{color:var(--tone);flex:none}
.ehr-meta .ehr-score,.ehr-meta .ehr-score svg{color:#34d399}
.ehr-desc{margin:0;max-width:36em;font-size:clamp(15px,1.15vw,17px);line-height:1.65;color:#d4d4d4}
.ehr-subs{display:flex;flex-wrap:wrap;gap:8px}
.ehr-subs span{font-size:13px;padding:5px 11px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#d4d4d4;white-space:nowrap}
.ehr-root[data-layout=stack] .ehr-period{font-size:26px}
.ehr-root[data-layout=stack] .ehr-title{font-size:19px}
.ehr-root[data-layout=stack] .ehr-level{font-size:12px;padding:4px 10px}
.ehr-root[data-layout=stack] .ehr-meta{font-size:13px;gap:4px 14px}
.ehr-root[data-layout=stack] .ehr-desc{font-size:14px;line-height:1.55}
.ehr-root[data-layout=stack] .ehr-subs span{font-size:12px;padding:4px 9px}

@keyframes ehr-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}
@keyframes ehr-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}
@keyframes ehr-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ehr-root[data-ready=true] .ehr-ch,.ehr-root[data-ready=true] .ehr-port,.ehr-root[data-ready=true] .ehr-fade{animation:none}}
`;

/* ------------------------------------------------------------------ */
/* Chapter                                                             */
/* ------------------------------------------------------------------ */

function Chapter({ entry, index, total }: { entry: EducationEntry; index: number; total: number }) {
  return (
    <article className="ehr-chap" style={{ ["--tone" as string]: TONE_HEX[entry.tone] }}>
      <div className="ehr-ln ehr-rail">
        <div className="ehr-bars" aria-hidden="true">
          {Array.from({ length: total }, (_, k) => (
            <span key={k} className="ehr-bar">
              <i />
            </span>
          ))}
        </div>
        <span className="ehr-micro ehr-idx">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <h3 className="ehr-ln ehr-period" style={{ margin: 0 }}>
        {formatPeriod(entry.period)}
      </h3>
      <span className="ehr-ln ehr-level">
        <GraduationCap size={15} /> {entry.level}
      </span>
      <p className="ehr-ln ehr-title">{entry.title}</p>
      <div className="ehr-ln ehr-meta">
        <span>
          <School size={15} /> {entry.school}
        </span>
        <span>
          <MapPin size={15} /> {entry.location}
        </span>
        <span className="ehr-score">
          <Award size={15} /> {entry.score}
        </span>
      </div>
      <p className="ehr-ln ehr-desc">{entry.description}</p>
      <div className="ehr-ln ehr-subs">
        {entry.subjects.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export default function EducationHelixRibbon({
  entries,
  lineOne = "My Education",
  lineTwo = "Journey",
  portrait,
  count,
  bio,
  scrollHint = "Scroll down",
  screens = 6,
}: EducationHelixRibbonProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const screwRef = useRef<HTMLDivElement>(null);
  const l1Ref = useRef<HTMLHeadingElement>(null);
  const l2Ref = useRef<HTMLDivElement>(null);
  const portRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  const reduced = !!useReducedMotion();
  const [ready, setReady] = useState(false);

  const ribbon = buildRibbon(entries);
  const entryCount = entries.length;

  // Lay out once the fonts are in (or after 2.5 s), so the headline is measured once and its intro plays once.
  useEffect(() => {
    let live = true;
    const go = () => {
      if (live) setReady(true);
    };
    const t = window.setTimeout(go, 2500);
    document.fonts.ready.catch(() => undefined).then(go);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const view = viewRef.current;
    const group = groupRef.current;
    const screw = screwRef.current;
    const l1 = l1Ref.current;
    const l2 = l2Ref.current;
    const port = portRef.current;
    const countEl = countRef.current;
    const foot = footRef.current;
    const text = textRef.current;
    const shade = shadeRef.current;
    if (!ready || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !countEl || !foot || !text || !shade) return;

    const slices = Array.from(screw.children) as HTMLDivElement[];
    const chapters = Array.from(text.children) as HTMLElement[];
    const lines = chapters.map((c) => Array.from(c.querySelectorAll<HTMLElement>(".ehr-ln")));
    const bars = chapters.map((c) => Array.from(c.querySelectorAll<HTMLElement>(".ehr-bar i")));
    const S = HELIX.slices;
    const n = slices.length / (2 * S);
    // entry each slice's card belongs to (cards are listed top-down; slices bottom-up)
    const sliceEntry = slices.map((_, k) => ribbon[n - 1 - Math.floor(k / (2 * S))].entry);
    const E = entryCount;
    const [c0, c1] = PHASE.chapters;
    const span = (c1 - c0) / E;

    // ---- layout, redone on resize ----
    const L = { W: 0, H: 0, R: 0, cw: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0, zHead: 0, gx: 0, gy: 0, wide: true };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      L.W = W;
      L.H = H;
      const wide = W >= 1024 && W / H > 1.05;
      L.wide = wide;
      root.dataset.layout = wide ? "wide" : "stack";
      const mobile = W < 720;
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24;

      // helix: photos on the right (wide) or across the top (stacked)
      if (wide) {
        L.cw = Math.min(W * 0.23, H * 0.4 * 1.5);
        L.gx = W * 0.23;
        L.gy = 0;
      } else {
        L.cw = Math.min(W * (mobile ? 0.58 : 0.42), H * 0.22 * 1.5);
        L.gx = 0;
        L.gy = -H * 0.25;
      }
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / HELIX.perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = Math.max(Math.min(W, H * 1.6) * 1.05, L.R * 2.4);
      view.style.perspective = px(L.persp);
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;
      // Two faces per slice, both readable: the back one is turned round and shows the mirrored
      // segment, so the ribbon never shows a reversed photo.
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2;
        const i = Math.floor(k / (2 * S));
        const j = Math.floor(k / 2) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S);
        const y = -(L.pitch * a) / (Math.PI * 2);
        const el = slices[k];
        // 1px of overlap each side hides the anti-aliasing hairline at every seam
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch);
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px";
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "");
      }

      // chapter text box
      if (wide) {
        const left = Math.max(g * 2.2, W * 0.06);
        text.style.left = px(left);
        text.style.top = px(H * 0.12);
        text.style.width = px(Math.min(W * 0.36, 560));
        text.style.height = px(H * 0.78);
      } else {
        text.style.left = px(g);
        text.style.top = px(H * 0.44);
        text.style.width = px(W - 2 * g);
        text.style.height = px(H * 0.56 - g);
      }

      // Headline: measured at 100px, then fitted. It sits a little behind the ribbon's front so
      // near cards pass in front of it; its layout is enlarged by exactly what the perspective
      // takes away, so it renders 1:1.
      L.zHead = -L.R * 0.45;
      const s = L.persp / (L.persp - L.zHead);
      l1.style.fontSize = "100px";
      l2.style.fontSize = "100px";
      const w1 = l1.offsetWidth;
      const w2 = l2.offsetWidth;
      const { cap, base } = measureFace(l1);
      const lead1 = l1.querySelector("[data-lead]") as HTMLElement | null;
      const o2 = lead1 ? lead1.offsetWidth / 100 : 0.5;
      const pw = cap * 1.25;
      const gap = 0.08;
      const lg = cap * 0.18;
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100);
      const bh = cap * 2 + lg;
      const f = Math.min(((mobile ? 0.86 : 0.8) * W) / bw, ((mobile ? 0.36 : 0.47) * H) / bh);
      const capH = cap * f;
      const left = -(bw * f) / 2 + (mobile ? 0 : W * 0.015);
      const topY = H * (mobile ? -0.08 : -0.06) - (bh * f) / 2;
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s);
        el.dataset.x = String(x / s);
        el.dataset.y = String((capTop - base * f + capH) / s);
      };
      place(l1, left, topY);
      place(l2, left + o2 * f, topY + capH + lg * f);
      port.style.width = px((pw * f) / s);
      port.style.height = px(capH / s);
      port.dataset.x = String((left + (w1 / 100 + gap) * f) / s);
      port.dataset.y = String(topY / s);
      // The count sits on line two's baseline, left of it (under it on phones).
      const cH = countEl.offsetHeight;
      const baseline2 = topY + capH * 2 + lg * f;
      countEl.style.left = px(W / 2 + left);
      countEl.style.top = px(H / 2 + baseline2 + (mobile ? 22 : -cH));
      draw(true);
    };

    /** Ribbon position (top-down card units) facing the viewer at p. */
    const frontAt = (p: number) => {
      // rising in: from a little before the first photo
      if (p < c0) return -1.6 + 1.6 * easeSine(seg(p, PHASE.enter[0], c0));
      const u = clamp01((p - c0) / (c1 - c0)) * E; // 0..E across the chapters
      const e = Math.min(E - 1, Math.floor(u));
      const t = u - e;
      // within a chapter: slow at its centre, quicker between (derivative never reaches 0)
      const g = t - (LINGER * Math.sin(2 * Math.PI * t)) / (2 * Math.PI);
      return 2 * e + 2 * g;
    };

    /** 0..1 visibility of chapter e (crossfades around each boundary; the last never fades out). */
    const chapterIn = (p: number, e: number, delay = 0) => {
      const a = c0 + e * span;
      const inT = e === 0 ? easeOut(seg(p, a - 0.04 + delay, a + 0.02 + delay)) : easeOut(seg(p, a - PHASE.fade * 0.2 + delay, a + PHASE.fade + delay));
      return inT;
    };
    const chapterOut = (p: number, e: number, delay = 0) => {
      if (e === E - 1) return 0;
      const b = c0 + (e + 1) * span;
      return easeInOut(seg(p, b - PHASE.fade + delay, b + PHASE.fade * 0.2 + delay));
    };

    // ---- per frame ----
    let cur = 0;
    let drawnAt = -1;
    // Only touch a style when its value changes: every write costs a style recalc, and most
    // elements sit still on most frames.
    const memo = new WeakMap<HTMLElement, Record<string, string>>();
    const set = (el: HTMLElement, prop: string, v: string) => {
      let m = memo.get(el);
      if (!m) memo.set(el, (m = {}));
      if (m[prop] === v) return;
      m[prop] = v;
      el.style.setProperty(prop, v);
    };
    const draw = (force?: boolean) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      if (!force && p === drawnAt) return;
      drawnAt = p;
      const calm = reduced;

      // headline + chrome
      const split = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]));
      const shift = W * 0.95;
      const z = L.zHead;
      const s = L.persp / (L.persp - z);
      const headOut = calm ? seg(p, PHASE.split[0], PHASE.split[1]) : 0;
      const setHead = (el: HTMLElement, dx: number) => {
        set(el, "transform", "translate3d(" + px(Number(el.dataset.x) + dx / s) + "," + px(Number(el.dataset.y)) + "," + px(z) + ")");
        set(el, "opacity", calm ? (1 - headOut).toFixed(3) : split >= 1 ? "0" : "1");
      };
      setHead(l1, calm ? 0 : split * shift);
      setHead(port, calm ? 0 : split * shift);
      setHead(l2, calm ? 0 : -split * shift);
      const bioT = seg(p, PHASE.bio[0], PHASE.bio[1]);
      set(foot, "opacity", (1 - bioT).toFixed(3));
      set(foot, "transform", "translateY(" + px(bioT * 40) + ")");
      const cT = seg(p, PHASE.split[0], PHASE.split[0] + 0.05);
      set(countEl, "opacity", (1 - cT).toFixed(3));
      set(countEl, "transform", "translateX(" + px(-cT * 30) + ")");

      // chapters: each line rises in (staggered), and lifts away as the next entry arrives
      const weight: number[] = [];
      for (let e = 0; e < E; e++) {
        const w = chapterIn(p, e) * (1 - chapterOut(p, e));
        weight.push(w);
        const ls = lines[e];
        const hidden = w <= 0.001 && chapterIn(p, e, 0.06) <= 0.001;
        set(chapters[e], "visibility", hidden ? "hidden" : "visible");
        if (!hidden || force) {
          for (let i = 0; i < ls.length; i++) {
            const d = i * PHASE.stagger;
            const tin = chapterIn(p, e, d);
            const tout = chapterOut(p, e, d * 0.5);
            const o = tin * (1 - tout);
            set(ls[i], "opacity", o.toFixed(3));
            set(ls[i], "transform", calm ? "none" : "translate3d(0," + px((1 - tin) * 26 - tout * 18) + ",0)");
            set(ls[i], "filter", calm || o > 0.98 || o < 0.02 ? "none" : "blur(" + ((1 - o) * 5).toFixed(1) + "px)");
          }
        }
        // progress rail: earlier entries full, this one filling, later ones empty
        for (let k = 0; k < bars[e].length; k++) {
          const fill = clamp01((p - (c0 + k * span)) / span);
          set(bars[e][k], "transform", "scaleX(" + fill.toFixed(3) + ")");
        }
      }
      set(shade, "opacity", chapterIn(p, 0).toFixed(3));

      // helix
      const enter = easeOut(seg(p, PHASE.enter[0], c0 + 0.02));
      if (enter <= 0) {
        set(group, "visibility", "hidden");
        return;
      }
      set(group, "visibility", "visible");
      const rise = (1 - enter) * (H / 2 + L.ch * 1.6 - L.gy);
      set(
        group,
        "transform",
        "translate3d(" + px(L.gx) + "," + px(L.gy + rise) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)"
      );
      // calm: the ribbon holds on the chapter in view instead of turning
      let front = frontAt(p);
      if (calm) {
        let best = 0;
        for (let e = 1; e < E; e++) if (weight[e] > weight[best]) best = e;
        front = 2 * best + 1;
      }
      // the card at `front` faces the viewer; the screw advance keeps it at the centre height
      const phi = -(n - (front + PAD)) * L.dTheta;
      const screwY = -(L.pitch * phi) / (Math.PI * 2);
      set(screw, "transform", "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")");
      for (let k = 0; k < slices.length; k++) {
        const i = Math.floor(k / (2 * S));
        const j = Math.floor(k / 2) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi;
        const c = k % 2 ? -Math.cos(a) : Math.cos(a);
        if (c < -0.05) continue;
        // darker round the back; the entry in focus lit, the others dimmed
        const depth = c >= 0.92 ? 1 : 0.4 + 0.6 * Math.max(0, c / 0.92);
        const lit = 0.38 + 0.62 * Math.max(weight[sliceEntry[k]], p < c0 ? 1 : 0);
        // in 1/40 steps: invisible banding, far fewer restyles while the ribbon turns
        const b = Math.round(depth * lit * 40) / 40;
        set(slices[k], "filter", b >= 1 ? "none" : "brightness(" + b + ")");
      }
    };

    // ---- scroll loop ----
    const target = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - stage.offsetHeight;
      return run > 0 ? clamp01(-r.top / run) : 0;
    };
    let raf = 0;
    let last = performance.now();
    let onScreen = true;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const goal = target();
      if (reduced) cur = goal;
      else {
        cur = lerp(cur, goal, 1 - Math.exp(-dt / SMOOTH_MS));
        if (Math.abs(goal - cur) < 0.00003) cur = goal;
      }
      draw();
      // Sleep once settled (or off screen); the next scroll wakes it.
      raf = onScreen && cur !== goal ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!onScreen || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => {
      onScreen = es[es.length - 1].isIntersecting;
      wake();
    });
    io.observe(root);
    window.addEventListener("scroll", wake, { passive: true });
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(stage);
    layout();
    cur = target();
    draw(true);
    root.setAttribute("data-ready", "true");
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      ro.disconnect();
      io.disconnect();
    };
    // ribbon is derived from entries; entryCount + the slice DOM capture what the effect reads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, reduced, lineOne, lineTwo, entryCount]);

  const letters = (txt: string, delay0: number) =>
    Array.from(txt).map((c, i) => (
      <span key={i} className="ehr-ch" style={{ animationDelay: delay0 + i * 0.045 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.3em" }} /> : c}
      </span>
    ));
  const firstWord = lineOne.split(" ")[0];
  const restWords = lineOne.slice(firstWord.length).trimStart();

  return (
    <div ref={rootRef} className="ehr-root" style={{ height: `calc(100svh * ${screens + 1})` }}>
      <style>{CSS}</style>
      <div ref={stageRef} className="ehr-stage" style={{ height: "100svh", width: "100%" }}>
        <div ref={viewRef} className="ehr-view">
          <div className="ehr-scene">
            <h2 ref={l1Ref} className="ehr-line" aria-label={`${lineOne} ${lineTwo}`}>
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(firstWord + " ", 0.08)}
              </span>
              {letters(restWords, 0.08 + (firstWord.length + 1) * 0.045)}
            </h2>
            <div ref={portRef} className="ehr-port">
              <Image src={portrait.src} alt={portrait.alt} fill sizes="240px" className="object-cover" draggable={false} />
            </div>
            <div ref={l2Ref} className="ehr-line ehr-line--accent" aria-hidden="true">
              {letters(lineTwo, 0.3)}
            </div>
            <div ref={groupRef} className="ehr-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="ehr-screw">
                {/* slices are bottom-up: the last card in `ribbon` is the lowest */}
                {[...ribbon].reverse().flatMap((card, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="ehr-slice" style={{ backgroundImage: `url(${JSON.stringify(card.src)})` }} />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={shadeRef} className="ehr-shade" aria-hidden="true" />

        <div ref={countRef} className="ehr-count ehr-micro">
          <span className="ehr-fade" style={{ display: "block" }}>
            {count}
          </span>
        </div>

        <div ref={textRef} className="ehr-text">
          {entries.map((e, i) => (
            <Chapter key={e.period} entry={e} index={i} total={entries.length} />
          ))}
        </div>

        <div ref={footRef} className="ehr-foot">
          {bio && <p className="ehr-bio ehr-fade">{bio}</p>}
          <span className="ehr-hint ehr-micro ehr-fade">{scrollHint}</span>
        </div>
      </div>
    </div>
  );
}
