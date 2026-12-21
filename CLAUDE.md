# Portfolio — Bishal Das

Personal portfolio site: a single-page home (hero → about → education → skills → projects → contact footer) plus statically generated project case-study pages at `/projects/[slug]`. Dark theme, motion-heavy, performance-conscious. Deployed on Netlify.

## Next.js 16 — not the version in your training data

`next@16.2.1` + `react@19.2.4`. APIs, conventions and file structure differ from older Next.js. Before writing Next-specific code (routing, `params`, metadata, caching, config), read the relevant guide in `node_modules/next/dist/docs/` (`01-app/`, `03-architecture/`, …) and heed deprecation notices. Example: route `params` are a Promise (`await params` in `src/app/projects/[slug]/page.tsx`).

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`, `eslint-config-next`)
- `npx tsc --noEmit -p .` — type-check (no test suite exists)
- `scripts/*.command` / `build_and_start.command` — double-click launchers for macOS; `.bat` for Windows

Lint includes the React Compiler hook rules — e.g. `react-hooks/set-state-in-effect` errors on calling `setState` synchronously inside `useEffect`. Do the reset in the event handler instead.

## Stack

- TypeScript, path alias `@/*` → `src/*`
- Tailwind CSS **v3** (`tailwind.config.ts`, `@tailwind` directives in `globals.css`) — not v4. Plus CSS Modules (`*.module.css`) for most section components.
- `framer-motion` (UI motion, `AnimatePresence`, `layoutId`), `gsap`, `@paper-design/shaders-react` (WebGL gradient), `@splinetool/react-spline`
- Icons: `lucide-react` and `react-icons`
- `cn()` helper in `src/lib/utils.ts` (clsx + tailwind-merge)
- Fonts via `next/font/google` in `src/app/layout.tsx`: Inter (`--font-inter`, body) and Syncopate (`--font-syncopate`, display/headings; Tailwind utility `font-syncopate`, defined in `tailwind.config.ts`).

## Layout

```
src/app/
  layout.tsx                 Root: fonts, Navbar, Footer, RouteWarmup, RouteTransitionCurtain
  page.tsx                   Home: Hero, About, EducationTimeline, Skills, Projects
  projects/[slug]/page.tsx   Case study page (generateStaticParams + generateMetadata)
  globals.css                Design tokens (:root vars), base styles, .container, .section-title
  icon.tsx                   Generated favicon
src/components/
  Navbar/Navbar.tsx          Fixed header: logo + NavMenu. Hidden on /projects/*
  Hero/ About/ Education/ Skills/ Projects/ Footer/   Home sections (Footer holds #contact)
  Education/education-data.ts       Education entries (text, subjects, two photos each)
  Education/EducationTimeline.tsx   #education section wrapper around the helix ribbon
  Education/EducationHelixRibbon.tsx  Pinned scroll story: headline splits, a 3D helix of the photos turns
                                     continuously (slowing on each entry) while that entry's flat text
                                     reveals beside it (below on narrow screens); its photos light up
  Skills/skills-data.ts      Skill list (Icon component + brand color + optional backdrop tint)
  Skills/Skills.tsx          Showcase: click a skill → tile swaps out the top / in from below, colour wash, huge name
  RouteWarmup.tsx            Idle-time prefetch of routes + project hero images
  ui/
    nav-menu.tsx             Menu dropdown (circle-reveal from trigger, active-section highlight)
    route-transition-curtain.tsx   Full-screen page transition; exports startPageTransition,
                                   isPageTransitionActive, PAGE_TRANSITION_END_EVENT
    transition-link.tsx      Use instead of <Link> for internal route changes (plays curtain)
    use-deferred-mount.ts    Delay heavy work (WebGL) until in view AND no transition running
    pause-offscreen.tsx      (in layout) pauses CSS animations of .gradient-text / [data-pause-offscreen] when out of view
    animated-gradient, space-parallax, zoom-parallax, scroll-reveal, handwriting-text
src/lib/
  projects-data.ts           Single source of truth for projects
  utils.ts                   cn()
public/                      Self-hosted WebP images (projects/, education/), fonts/, resume.pdf
```

## Conventions

- **Project data**: add/edit projects only in `src/lib/projects-data.ts` (`PROJECTS_DATA` keyed by slug; `ALL_PROJECTS` sorted by `id`; `projectPath(slug)`). It feeds the home cards, zoom-parallax gallery, case-study pages, transition-curtain labels and route warmup. It contains Tailwind class strings, which is why `src/lib/**` is in Tailwind's `content`.
- **Section anchors**: `#about`, `#education`, `#skills`, `#projects`, `#contact`. The nav menu smooth-scrolls to them and strips the hash via `history.replaceState`.
- **Performance matters** (recent commits are perf work): images are self-hosted WebP; WebGL/heavy effects mount via `useDeferredMount`; avoid `backdrop-filter` blur over anything that animates or scrolls underneath (navbar, hero, cards); animate transform/opacity/clip-path, not layout. Endless ambient motion goes in CSS keyframes (not framer-motion `repeat: Infinity`, which runs JS every frame) and must pause off screen (`data-pause-offscreen`, or an IntersectionObserver). rAF loops sleep when idle and only write styles that changed.
- **Accessibility floor**: respect `useReducedMotion()` (framer-motion) / `prefers-reduced-motion`, keep visible `focus-visible` rings, Escape closes overlays and returns focus.
- **Visual language**: background `#0a0a0a`, blue accent `#3b82f6` (`blue-400/500`), neutral greys, Syncopate uppercase for display text, mono micro-labels with wide tracking. Each project has its own `accentColor`.
- Client components need `'use client'`; pages/layout stay server components.
- `next.config.ts` allows remote images from `images.unsplash.com` and `assets.aceternity.com`; prefer local `/public` assets.

## Deploy

Netlify with `@netlify/plugin-nextjs` (`netlify.toml`). Git default branch: `main`.
