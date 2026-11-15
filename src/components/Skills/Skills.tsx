'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './Skills.module.css';

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiGreensock,
  SiPython,
  SiFastapi,
  SiStreamlit,
  SiPydantic,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiExpress,
  SiDocker,
  SiGit,
  SiGithub,
  SiVercel,
  SiVite,
  SiFigma,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { TbWriting, TbBinaryTree, TbChartDots3, TbLanguage, TbChartBar, TbApi } from 'react-icons/tb';
import { FaBrain } from 'react-icons/fa6';

export type Skill = {
  name: string;
  icon: React.ReactNode;
  project: string;
  description: string;
};

export type SkillCategory = {
  category: string;
  techs: Skill[];
};

// Structured skills data derived from actual project implementations
const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend & Creative UI',
    techs: [
      {
        name: 'Next.js',
        icon: <SiNextdotjs className="text-white" />,
        project: 'Portfolio & Code Annotator',
        description:
          'Production architecture using Next.js 16 App Router, Turbopack, route prefetching, Server Components, dynamic SSR deferral, and static site generation.',
      },
      {
        name: 'React',
        icon: <SiReact className="text-[#61DAFB]" />,
        project: 'Code Annotator & SentiScope',
        description:
          'Deep experience with React 19/18 concurrent transitions, custom hooks, component lifecycles, and high-performance reactive state management.',
      },
      {
        name: 'TypeScript',
        icon: <SiTypescript className="text-[#3178C6]" />,
        project: 'Code Annotator & Portfolio',
        description:
          'Strict static typing across codebases, modeling AST tokens, coordinate synchronization interfaces, and runtime schemas.',
      },
      {
        name: 'Tailwind CSS',
        icon: <SiTailwindcss className="text-[#38BDF8]" />,
        project: 'Portfolio & Code Annotator',
        description:
          'Utility-first styling with Tailwind CSS v4 & v3, OKLCH color palettes, custom keyframe animations, glassmorphism, and responsive layouts.',
      },
      {
        name: 'Three.js / WebGL',
        icon: <SiThreedotjs className="text-white" />,
        project: 'Portfolio Hero & About',
        description:
          'Crafting interactive 3D graphics, relativistic black hole raymarching GLSL shaders, canvas uniforms, and real-time noise gradient shader pipelines.',
      },
      {
        name: 'GSAP',
        icon: <SiGreensock className="text-[#88CE02]" />,
        project: 'FlowArt & Cinematic Footer',
        description:
          'Architecting advanced scroll-driven animations with ScrollTrigger, non-blocking pinning, magnetic physics, and 30° angular sequence timelines.',
      },
      {
        name: 'Framer Motion',
        icon: <SiFramer className="text-[#0055FF]" />,
        project: 'Space Parallax & Portfolio',
        description:
          'Crafting smooth physics-based micro-interactions, 3D perspective mouse-tilt cards, and scroll-linked coordinate transforms.',
      },
      {
        name: 'Monaco Editor',
        icon: <VscCode className="text-[#007ACC]" />,
        project: 'Code Annotator',
        description:
          "Integrating VS Code's core editor engine with dynamic line coordinate telemetry, syntax tokenization, gutter markers, and dual-pane scroll sync.",
      },
      {
        name: 'TipTap Engine',
        icon: <TbWriting className="text-[#00DF8F]" />,
        project: 'Code Annotator',
        description:
          'Building rich-text annotation engines backed by ProseMirror document trees, custom review nodes, and direct PostgreSQL JSONB serialization.',
      },
    ],
  },
  {
    category: 'Backend & Architecture',
    techs: [
      {
        name: 'Python',
        icon: <SiPython className="text-[#3776AB]" />,
        project: 'The Delhi Effect & SentiScope',
        description:
          'Core backend language for high-throughput ASGI microservices, asynchronous data preprocessing pipelines, and ML model serving.',
      },
      {
        name: 'FastAPI',
        icon: <SiFastapi className="text-[#009688]" />,
        project: 'SentiScope',
        description:
          'Developing high-performance asynchronous REST microservices with Starlette CORS, Pydantic validation, and sub-25ms inference response times.',
      },
      {
        name: 'REST APIs',
        icon: <TbApi className="text-[#38BDF8]" />,
        project: 'FastAPI & Node.js',
        description:
          'Architecting stateless, secure RESTful endpoints, request/response lifecycle validation, rate limiting, and CORS middleware across ASGI and Node runtimes.',
      },
      {
        name: 'Node.js',
        icon: <SiNodedotjs className="text-[#5FA04E]" />,
        project: 'Code Annotator & Portfolio',
        description:
          'Building scalable event-driven backend services, connection pools, and full-stack REST API routing architectures.',
      },
      {
        name: 'PostgreSQL',
        icon: <SiPostgresql className="text-[#4169E1]" />,
        project: 'Code Annotator',
        description:
          'Relational schema design with normalized relations, foreign key cascades, and native JSONB columns storing complex ProseMirror trees.',
      },
      {
        name: 'Prisma 7',
        icon: <SiPrisma className="text-[#5A67D8]" />,
        project: 'Code Annotator',
        description:
          'Modern ORM architecture with the Prisma 7 driver adapter pattern (@prisma/adapter-pg), connection pooling, and transactional multi-table updates.',
      },
      {
        name: 'Streamlit',
        icon: <SiStreamlit className="text-[#FF4B4B]" />,
        project: 'The Delhi Effect',
        description:
          'Building interactive machine learning web applications with dynamic cascading dropdown hierarchies and real-time depreciation calculators.',
      },
      {
        name: 'Pydantic',
        icon: <SiPydantic className="text-[#E92063]" />,
        project: 'SentiScope',
        description:
          'Strict data validation, payload parsing, schema enforcement, and telemetry contracts for machine learning inference endpoints.',
      },
      {
        name: 'Express',
        icon: <SiExpress className="text-white" />,
        project: 'Backend Services',
        description:
          'Creating modular API routes, authentication middleware, error handling pipelines, and REST endpoints in Node environments.',
      },
    ],
  },
  {
    category: 'Machine Learning & NLP',
    techs: [
      {
        name: 'Scikit-Learn',
        icon: <SiScikitlearn className="text-[#F7931E]" />,
        project: 'SentiScope & The Delhi Effect',
        description:
          'Building production ML pipelines with ColumnTransformer, OneHotEncoder, and benchmarking Linear SVC, Logistic Regression, and Random Forest.',
      },
      {
        name: 'XGBoost',
        icon: <TbBinaryTree className="text-[#22C55E]" />,
        project: 'The Delhi Effect',
        description:
          'Training high-accuracy histogram gradient-boosted regressors (R² = 0.854) modeling non-linear automotive depreciation and regulatory ban cliffs.',
      },
      {
        name: 'SHAP (XAI)',
        icon: <TbChartDots3 className="text-[#EC4899]" />,
        project: 'The Delhi Effect',
        description:
          'Demystifying black-box models using TreeExplainer additive Shapley values, waterfall impact plots, and individual feature contributions.',
      },
      {
        name: 'NLTK',
        icon: <TbLanguage className="text-[#38BDF8]" />,
        project: 'SentiScope',
        description:
          'Natural language processing pipelines featuring punkt tokenization, stopword suppression, regex normalization, and lexical n-gram analysis.',
      },
      {
        name: 'Pandas',
        icon: <SiPandas className="text-[#150458]" />,
        project: 'The Delhi Effect & SentiScope',
        description:
          'Tabular data engineering, multi-dimensional feature vector assembly, time-based feature derivation, and high-volume dataset cleaning.',
      },
      {
        name: 'NumPy',
        icon: <SiNumpy className="text-[#013243]" />,
        project: 'The Delhi Effect & SentiScope',
        description:
          'Vectorized mathematical operations, matrix manipulations, multidimensional array indexing, and low-latency numerical transformations.',
      },
      {
        name: 'Recharts',
        icon: <TbChartBar className="text-[#A855F7]" />,
        project: 'SentiScope',
        description:
          'Crafting interactive 2x2 confusion matrices, multi-axis radar performance charts, and real-time sentiment distribution histograms.',
      },
      {
        name: 'TF-IDF Vectors',
        icon: <FaBrain className="text-[#F59E0B]" />,
        project: 'SentiScope',
        description:
          'Projecting text tokens into high-dimensional sparse vector spaces (221,707 features) for rapid sub-20ms linear sentiment classification.',
      },
    ],
  },
  {
    category: 'Databases, Cloud & DevOps',
    techs: [
      {
        name: 'MongoDB',
        icon: <SiMongodb className="text-[#47A248]" />,
        project: 'Full-Stack Applications',
        description:
          'Designing flexible BSON document schemas, aggregation pipelines, dynamic indexing, and scalable NoSQL collections.',
      },
      {
        name: 'MySQL',
        icon: <SiMysql className="text-[#4479A1]" />,
        project: 'Relational Database',
        description:
          'Managing relational data integrity with ACID transactions, indexing optimization, complex joins, and structured query performance.',
      },
      {
        name: 'Git',
        icon: <SiGit className="text-[#F05032]" />,
        project: 'All Projects',
        description:
          'Advanced version control workflows including interactive rebasing, feature branching, conflict resolution, and commit hygiene.',
      },
      {
        name: 'GitHub',
        icon: <SiGithub className="text-white" />,
        project: 'All Projects',
        description:
          'Managing open-source repositories, PR reviews, code review annotations, and automated repository workflows.',
      },
      {
        name: 'Docker',
        icon: <SiDocker className="text-[#2496ED]" />,
        project: 'Containerization',
        description:
          'Containerizing full-stack web and ML applications ensuring consistent multi-container environments across development and production.',
      },
      {
        name: 'Vercel',
        icon: <SiVercel className="text-white" />,
        project: 'Portfolio Deployment',
        description:
          'Deploying production Next.js applications with edge functions, global CDN caching, and automated preview branch builds.',
      },
      {
        name: 'Vite',
        icon: <SiVite className="text-[#646CFF]" />,
        project: 'SentiScope',
        description:
          'Ultra-fast frontend build tooling with hot module replacement (HMR), optimized Rollup bundling, and local proxy configuration.',
      },
      {
        name: 'Figma',
        icon: <SiFigma className="text-[#F24E1E]" />,
        project: 'Design Systems',
        description:
          'Designing UI/UX design systems, component state libraries, typography hierarchies, and dark glassmorphic interface mockups.',
      },
    ],
  },
];

const POPOVER_HALF_WIDTH = 170;
const POPOVER_HEIGHT = 210;

/** Fixed-position coordinates for the popover, kept inside the viewport. */
function popoverPosition(target: HTMLElement) {
  const rect = target.getBoundingClientRect();
  let left = rect.left + rect.width / 2;
  let top = rect.bottom + 14;
  if (top + POPOVER_HEIGHT > window.innerHeight) top = rect.top - 200;
  left = Math.min(Math.max(left, POPOVER_HALF_WIDTH + 12), window.innerWidth - POPOVER_HALF_WIDTH - 12);
  return { top, left };
}

type Popup = { skill: Skill; top: number; left: number };

export default function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [popup, setPopup] = useState<Popup | null>(null);

  // Pop the icons in the first time the grid scrolls into view.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  // While the popover is open: close it on scroll or on a tap outside the skills.
  const isOpen = popup !== null;
  useEffect(() => {
    if (!isOpen) return;
    const close = () => setPopup(null);
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest('[data-skill]')) close();
    };
    window.addEventListener('scroll', close, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('scroll', close);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen]);

  // Spotlight glow: only while a mouse moves over the grid, at most once per frame,
  // reading every card rect before writing any style (no layout thrashing).
  const frameRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const onGridPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    pointerRef.current = { x: e.clientX, y: e.clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const cards = gridRef.current?.children;
      if (!cards) return;
      const { x, y } = pointerRef.current;
      const rects = Array.from(cards, (card) => card.getBoundingClientRect());
      rects.forEach((rect, i) => {
        // Write to the card's .spotlight layer (its first child) so only the glow restyles.
        const spotlight = cards[i].firstElementChild as HTMLElement | null;
        spotlight?.style.setProperty('--mouse-x', `${x - rect.left}px`);
        spotlight?.style.setProperty('--mouse-y', `${y - rect.top}px`);
      });
    });
  }, []);
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  // Mouse: hover shows the popover. Touch / pen / keyboard: tap or Enter toggles it.
  const onItemPointerEnter = useCallback((skill: Skill, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setPopup({ skill, ...popoverPosition(e.currentTarget) });
  }, []);
  const onItemPointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setPopup(null);
  }, []);
  const toggleItem = useCallback((skill: Skill, target: HTMLElement) => {
    setPopup((prev) => (prev?.skill.name === skill.name ? null : { skill, ...popoverPosition(target) }));
  }, []);
  const onItemPointerUp = useCallback(
    (skill: Skill, e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') toggleItem(skill, e.currentTarget);
    },
    [toggleItem]
  );
  const onItemKeyDown = useCallback(
    (skill: Skill, e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem(skill, e.currentTarget);
      } else if (e.key === 'Escape') {
        setPopup(null);
      }
    },
    [toggleItem]
  );

  // The grid (~40 items) only re-renders when it first becomes visible — not on every hover.
  const grid = useMemo(
    () =>
      SKILLS.map((skillGroup, idx) => (
        <div key={skillGroup.category} className={styles.skillCategory}>
          <span aria-hidden="true" className={styles.spotlight} />
          <div className={styles.cardContent}>
            <h3 className={styles.categoryTitle}>{skillGroup.category}</h3>
            <div className={styles.skillsList}>
              {skillGroup.techs.map((tech, tIdx) => (
                <div
                  key={tech.name}
                  data-skill
                  style={{ transitionDelay: `${idx * 0.08 + tIdx * 0.04}s` }}
                  className={`${styles.skillItem} ${isVisible ? styles.animateIn : ''}`}
                  onPointerEnter={(e) => onItemPointerEnter(tech, e)}
                  onPointerLeave={onItemPointerLeave}
                  onPointerUp={(e) => onItemPointerUp(tech, e)}
                  onKeyDown={(e) => onItemKeyDown(tech, e)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${tech.name}: ${tech.project}`}
                >
                  <div className={styles.iconWrapper}>{tech.icon}</div>
                  <span className={styles.skillName}>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )),
    [isVisible, onItemPointerEnter, onItemPointerLeave, onItemPointerUp, onItemKeyDown]
  );

  return (
    <>
      <section id="skills" className={styles.skillsSection}>
        <div className="container">
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>

          <div className={styles.skillsGrid} ref={gridRef} onPointerMove={onGridPointerMove}>
            {grid}
          </div>
        </div>
      </section>

      {/* Floating popover for the hovered / tapped skill */}
      {popup && (
        <div role="tooltip" className={styles.popoverContent} style={{ top: `${popup.top}px`, left: `${popup.left}px` }}>
          <div className={styles.popoverHeader}>
            <div className={styles.popoverIconBg}>
              <div className={styles.popoverIcon}>{popup.skill.icon}</div>
            </div>
            <div className={styles.popoverTitleGroup}>
              <h3 className={styles.popoverTitle}>{popup.skill.name}</h3>
              <span className={styles.popoverBadge}>{popup.skill.project}</span>
            </div>
          </div>
          <p className={styles.popoverDesc}>{popup.skill.description}</p>
        </div>
      )}
    </>
  );
}
