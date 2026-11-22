import type { IconType } from 'react-icons';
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
  /** Brand icon; rendered at several sizes (picker, stage, reflection). */
  Icon: IconType;
  /** Brand colour for the icon. */
  color: string;
  /** Backdrop wash colour. Defaults to `color`; set where the brand colour vanishes on #0a0a0a. */
  tint?: string;
  project: string;
  description: string;
};

export type SkillCategory = {
  category: string;
  /** Short label for the picker tabs. */
  short: string;
  techs: Skill[];
};

export const tintOf = (skill: Skill) => skill.tint ?? skill.color;

// Structured skills data derived from actual project implementations
export const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend & Creative UI',
    short: 'Frontend',
    techs: [
      {
        name: 'Next.js',
        Icon: SiNextdotjs,
        color: '#ffffff',
        tint: '#3b82f6',
        project: 'Portfolio & Code Annotator',
        description:
          'Production architecture using Next.js 16 App Router, Turbopack, route prefetching, Server Components, dynamic SSR deferral, and static site generation.',
      },
      {
        name: 'React',
        Icon: SiReact,
        color: '#61DAFB',
        project: 'Code Annotator & SentiScope',
        description:
          'Deep experience with React 19/18 concurrent transitions, custom hooks, component lifecycles, and high-performance reactive state management.',
      },
      {
        name: 'TypeScript',
        Icon: SiTypescript,
        color: '#3178C6',
        project: 'Code Annotator & Portfolio',
        description:
          'Strict static typing across codebases, modeling AST tokens, coordinate synchronization interfaces, and runtime schemas.',
      },
      {
        name: 'Tailwind CSS',
        Icon: SiTailwindcss,
        color: '#38BDF8',
        project: 'Portfolio & Code Annotator',
        description:
          'Utility-first styling with Tailwind CSS v4 (Code Annotator) and v3 (this portfolio), OKLCH color palettes, custom keyframe animations, glassmorphism, and responsive layouts.',
      },
      {
        name: 'Three.js / WebGL',
        Icon: SiThreedotjs,
        color: '#ffffff',
        tint: '#3b82f6',
        project: 'Portfolio Hero',
        description:
          'Writing real-time WebGL2 GLSL shaders by hand: the animated swirl-and-distortion gradient behind this hero, driven by canvas uniforms, capped pixel ratio, and deferred until on screen.',
      },
      {
        name: 'GSAP',
        Icon: SiGreensock,
        color: '#88CE02',
        project: 'FlowArt & Cinematic Footer',
        description:
          'Architecting advanced scroll-driven animations with ScrollTrigger, non-blocking pinning, magnetic physics, and 30° angular sequence timelines.',
      },
      {
        name: 'Framer Motion',
        Icon: SiFramer,
        color: '#0055FF',
        project: 'Space Parallax & Portfolio',
        description:
          'Crafting smooth physics-based micro-interactions, 3D perspective mouse-tilt cards, and scroll-linked coordinate transforms.',
      },
      {
        name: 'Monaco Editor',
        Icon: VscCode,
        color: '#007ACC',
        project: 'Code Annotator',
        description:
          "Integrating VS Code's core editor engine with dynamic line coordinate telemetry, syntax tokenization, gutter markers, and dual-pane scroll sync.",
      },
      {
        name: 'TipTap Engine',
        Icon: TbWriting,
        color: '#00DF8F',
        project: 'Code Annotator',
        description:
          'Building rich-text annotation engines backed by ProseMirror document trees, custom review nodes, and direct PostgreSQL JSONB serialization.',
      },
    ],
  },
  {
    category: 'Backend & Architecture',
    short: 'Backend',
    techs: [
      {
        name: 'Python',
        Icon: SiPython,
        color: '#3776AB',
        project: 'The Delhi Effect & SentiScope',
        description:
          'Core backend language for high-throughput ASGI microservices, asynchronous data preprocessing pipelines, and ML model serving.',
      },
      {
        name: 'FastAPI',
        Icon: SiFastapi,
        color: '#009688',
        project: 'SentiScope',
        description:
          'Developing high-performance asynchronous REST microservices with Starlette CORS, Pydantic validation, and sub-25ms inference response times.',
      },
      {
        name: 'REST APIs',
        Icon: TbApi,
        color: '#38BDF8',
        project: 'FastAPI & Node.js',
        description:
          'Architecting stateless, secure RESTful endpoints, request/response lifecycle validation, rate limiting, and CORS middleware across ASGI and Node runtimes.',
      },
      {
        name: 'Node.js',
        Icon: SiNodedotjs,
        color: '#5FA04E',
        project: 'Code Annotator & Portfolio',
        description:
          'Building scalable event-driven backend services, connection pools, and full-stack REST API routing architectures.',
      },
      {
        name: 'PostgreSQL',
        Icon: SiPostgresql,
        color: '#4169E1',
        project: 'Code Annotator',
        description:
          'Relational schema design with normalized relations, foreign key cascades, and native JSONB columns storing complex ProseMirror trees.',
      },
      {
        name: 'Prisma 7',
        Icon: SiPrisma,
        color: '#5A67D8',
        project: 'Code Annotator',
        description:
          'Modern ORM architecture with the Prisma 7 driver adapter pattern (@prisma/adapter-pg), connection pooling, and transactional multi-table updates.',
      },
      {
        name: 'Streamlit',
        Icon: SiStreamlit,
        color: '#FF4B4B',
        project: 'The Delhi Effect',
        description:
          'Building interactive machine learning web applications with dynamic cascading dropdown hierarchies and real-time depreciation calculators.',
      },
      {
        name: 'Pydantic',
        Icon: SiPydantic,
        color: '#E92063',
        project: 'SentiScope',
        description:
          'Strict data validation, payload parsing, schema enforcement, and telemetry contracts for machine learning inference endpoints.',
      },
      {
        name: 'Express',
        Icon: SiExpress,
        color: '#ffffff',
        tint: '#3b82f6',
        project: 'Backend Services',
        description:
          'Creating modular API routes, authentication middleware, error handling pipelines, and REST endpoints in Node environments.',
      },
    ],
  },
  {
    category: 'Machine Learning & NLP',
    short: 'ML & NLP',
    techs: [
      {
        name: 'Scikit-Learn',
        Icon: SiScikitlearn,
        color: '#F7931E',
        project: 'SentiScope & The Delhi Effect',
        description:
          'Building production ML pipelines with ColumnTransformer, OneHotEncoder, and benchmarking Linear SVC, Logistic Regression, and Random Forest.',
      },
      {
        name: 'XGBoost',
        Icon: TbBinaryTree,
        color: '#22C55E',
        project: 'The Delhi Effect',
        description:
          'Training high-accuracy histogram gradient-boosted regressors (R² = 0.854) modeling non-linear automotive depreciation and regulatory ban cliffs.',
      },
      {
        name: 'SHAP (XAI)',
        Icon: TbChartDots3,
        color: '#EC4899',
        project: 'The Delhi Effect',
        description:
          'Demystifying black-box models using TreeExplainer additive Shapley values, waterfall impact plots, and individual feature contributions.',
      },
      {
        name: 'NLTK',
        Icon: TbLanguage,
        color: '#38BDF8',
        project: 'SentiScope',
        description:
          'Natural language processing pipelines featuring punkt tokenization, stopword suppression, regex normalization, and lexical n-gram analysis.',
      },
      {
        name: 'Pandas',
        Icon: SiPandas,
        // Brand navy (#150458) disappears on the dark page; a lighter violet from the same family.
        color: '#8b7cf6',
        project: 'The Delhi Effect & SentiScope',
        description:
          'Tabular data engineering, multi-dimensional feature vector assembly, time-based feature derivation, and high-volume dataset cleaning.',
      },
      {
        name: 'NumPy',
        Icon: SiNumpy,
        // Brand navy (#013243) disappears on the dark page; NumPy's secondary light blue instead.
        color: '#4dabcf',
        project: 'The Delhi Effect & SentiScope',
        description:
          'Vectorized mathematical operations, matrix manipulations, multidimensional array indexing, and low-latency numerical transformations.',
      },
      {
        name: 'Recharts',
        Icon: TbChartBar,
        color: '#A855F7',
        project: 'SentiScope',
        description:
          'Crafting interactive 2x2 confusion matrices, multi-axis radar performance charts, and real-time sentiment distribution histograms.',
      },
      {
        name: 'TF-IDF Vectors',
        Icon: FaBrain,
        color: '#F59E0B',
        project: 'SentiScope',
        description:
          'Projecting text tokens into high-dimensional sparse vector spaces (221,707 features) for rapid sub-20ms linear sentiment classification.',
      },
    ],
  },
  {
    category: 'Databases, Cloud & DevOps',
    short: 'DevOps',
    techs: [
      {
        name: 'MongoDB',
        Icon: SiMongodb,
        color: '#47A248',
        project: 'Full-Stack Applications',
        description:
          'Designing flexible BSON document schemas, aggregation pipelines, dynamic indexing, and scalable NoSQL collections.',
      },
      {
        name: 'MySQL',
        Icon: SiMysql,
        color: '#4479A1',
        project: 'Relational Database',
        description:
          'Managing relational data integrity with ACID transactions, indexing optimization, complex joins, and structured query performance.',
      },
      {
        name: 'Git',
        Icon: SiGit,
        color: '#F05032',
        project: 'All Projects',
        description:
          'Advanced version control workflows including interactive rebasing, feature branching, conflict resolution, and commit hygiene.',
      },
      {
        name: 'GitHub',
        Icon: SiGithub,
        color: '#ffffff',
        tint: '#3b82f6',
        project: 'All Projects',
        description:
          'Managing open-source repositories, PR reviews, code review annotations, and automated repository workflows.',
      },
      {
        name: 'Docker',
        Icon: SiDocker,
        color: '#2496ED',
        project: 'Containerization',
        description:
          'Containerizing full-stack web and ML applications ensuring consistent multi-container environments across development and production.',
      },
      {
        name: 'Vercel',
        Icon: SiVercel,
        color: '#ffffff',
        tint: '#3b82f6',
        project: 'Portfolio Deployment',
        description:
          'Deploying production Next.js applications with edge functions, global CDN caching, and automated preview branch builds.',
      },
      {
        name: 'Vite',
        Icon: SiVite,
        color: '#646CFF',
        project: 'SentiScope',
        description:
          'Ultra-fast frontend build tooling with hot module replacement (HMR), optimized Rollup bundling, and local proxy configuration.',
      },
      {
        name: 'Figma',
        Icon: SiFigma,
        color: '#F24E1E',
        project: 'Design Systems',
        description:
          'Designing UI/UX design systems, component state libraries, typography hierarchies, and dark glassmorphic interface mockups.',
      },
    ],
  },
];
