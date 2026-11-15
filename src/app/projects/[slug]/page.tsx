import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { IconType } from 'react-icons';
import {
  FiAlertTriangle,
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,
  FiBarChart2,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiCode,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiEdit3,
  FiExternalLink,
  FiFileText,
  FiGrid,
  FiLayers,
  FiRefreshCw,
  FiSearch,
  FiShield,
  FiSliders,
  FiTrash2,
  FiTrendingDown,
  FiZap,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import TransitionLink from '@/components/ui/transition-link';
import { Reveal, ReadingProgress } from '@/components/ui/scroll-reveal';
import { PROJECTS_DATA, ALL_PROJECTS, projectPath, type ProjectDetail } from '@/lib/projects-data';
import { cn } from '@/lib/utils';

interface Props {
  params: Promise<{ slug: string }>;
}

/** Maps `keyFeatures[].iconName` in projects-data to an icon; unknown names fall back to FiCode. */
const FEATURE_ICONS: Record<string, IconType> = {
  AlertTriangle: FiAlertTriangle,
  BarChart2: FiBarChart2,
  CheckCircle: FiCheckCircle,
  Code: FiCode,
  Compass: FiCompass,
  Cpu: FiCpu,
  Database: FiDatabase,
  Edit3: FiEdit3,
  FileSearch: FiSearch,
  FileText: FiFileText,
  Grid: FiGrid,
  History: FiClock,
  Layers: FiLayers,
  ShieldAlert: FiShield,
  Sliders: FiSliders,
  Sync: FiRefreshCw,
  Trash2: FiTrash2,
  TrendingDown: FiTrendingDown,
  Zap: FiZap,
};

const pad = (n: number) => String(n).padStart(2, '0');

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA[slug];

  if (!project) {
    return { title: 'Project Not Found | Bishal Das' };
  }

  return {
    title: `${project.name} | Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS_DATA[slug];

  if (!project) {
    notFound();
  }

  const currentIndex = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = ALL_PROJECTS[(currentIndex + 1) % ALL_PROJECTS.length];
  const prevProject = ALL_PROJECTS[(currentIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const accent = project.accentColor;

  return (
    <>
      <ReadingProgress className={cn('bg-gradient-to-r', accent.gradient)} />

      <main className="relative isolate min-h-screen overflow-x-clip bg-[#090a0f] pb-24 text-white">
        {/* Ambient light */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-gradient-to-r opacity-[0.12] blur-[140px]',
            accent.gradient
          )}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top bar */}
          <nav className="flex flex-wrap items-center justify-between gap-3 pt-6 sm:pt-8">
            <TransitionLink
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-300 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
            >
              <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
              All projects
            </TransitionLink>

            <span className="font-mono text-xs text-neutral-400">
              Project {pad(currentIndex + 1)} / {pad(ALL_PROJECTS.length)}
            </span>
          </nav>

          {/* Hero */}
          <header className="grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-24">
            <Reveal>
              <span
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wider',
                  accent.bg,
                  accent.border,
                  accent.text
                )}
              >
                {project.category}
              </span>

              <h1 className="mt-5 font-syncopate text-3xl font-bold uppercase leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
                {project.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03]',
                    accent.gradient
                  )}
                >
                  <FaGithub className="text-base" />
                  View source
                  <FiExternalLink className="text-xs" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:bg-white/5"
                >
                  How it works
                  <FiArrowDown />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className={cn('absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br opacity-25 blur-3xl', accent.gradient)}
              />
              {/* Source images are 1024×1024; a square frame shows them uncropped. */}
              <div className={cn('relative aspect-square overflow-hidden rounded-3xl border bg-neutral-950', accent.border)}>
                <Image
                  src={project.heroImage}
                  alt={project.card.imageAlt}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </header>

          {/* At a glance */}
          <section aria-label="At a glance" className="mb-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {project.metrics.map((metric, idx) => (
              <Reveal
                key={metric.label}
                delay={idx * 0.05}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
              >
                <div className="text-xs uppercase tracking-wider text-neutral-400">{metric.label}</div>
                <div className={cn('mt-1.5 text-lg font-bold sm:text-2xl', accent.text)}>{metric.value}</div>
                <div className="mt-1 text-xs leading-snug text-neutral-400 sm:text-sm">{metric.desc}</div>
              </Reveal>
            ))}
          </section>

          {/* Overview */}
          <section className="mb-24">
            <SectionHeading eyebrow="Overview" title="The project in brief" accent={accent.text} />
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <OverviewCard title="What it does" icon={FiFileText} accent={accent} text={project.summary} />
              <OverviewCard
                title="Why it matters"
                icon={FiZap}
                accent={accent}
                text={project.valueProposition}
                delay={0.08}
              />
            </div>
          </section>

          {/* How it works */}
          <section id="how-it-works" className="mb-24 scroll-mt-10">
            <SectionHeading
              eyebrow="Step by step"
              title="How it works"
              intro="A walkthrough of the main building blocks, one at a time."
              accent={accent.text}
            />

            <ol className="relative space-y-6 sm:space-y-8">
              <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-white/10 sm:left-6" />
              {project.milestones.map((step, idx) => (
                <Reveal as="li" key={step.id} className="relative pl-14 sm:pl-20">
                  <span
                    className={cn(
                      'absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border bg-[#090a0f] font-mono text-sm font-bold sm:h-12 sm:w-12',
                      accent.border,
                      accent.text
                    )}
                  >
                    {pad(idx + 1)}
                  </span>

                  <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20 sm:p-7">
                    <span className={cn('text-xs font-semibold uppercase tracking-wider', accent.text)}>
                      {step.badge}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold leading-snug sm:text-2xl">{step.title}</h3>
                    <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-neutral-300 sm:text-base">
                      {step.description}
                    </p>

                    {step.highlights && step.highlights.length > 0 && (
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                        {step.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2 text-sm leading-snug text-neutral-300">
                            <FiCheck className={cn('mt-0.5 shrink-0', accent.text)} />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {step.technicalSpec && (
                      <p className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-neutral-500">
                        {step.technicalSpec}
                      </p>
                    )}
                  </article>
                </Reveal>
              ))}
            </ol>
          </section>

          {/* Features */}
          <section className="mb-24">
            <SectionHeading eyebrow="Capabilities" title="Key features" accent={accent.text} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.keyFeatures.map((feat, idx) => {
                const Icon = FEATURE_ICONS[feat.iconName] ?? FiCode;
                return (
                  <Reveal
                    key={feat.title}
                    delay={(idx % 3) * 0.06}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20"
                  >
                    <div
                      className={cn(
                        'mb-4 flex h-10 w-10 items-center justify-center rounded-xl border',
                        accent.bg,
                        accent.border,
                        accent.text
                      )}
                    >
                      <Icon size={18} />
                    </div>
                    <h3 className="text-lg font-semibold">{feat.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-300">{feat.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {feat.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-neutral-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Architecture — collapsed by default so non-technical readers can skip it */}
          <section className="mb-24">
            <SectionHeading
              eyebrow="For engineers"
              title="Under the hood"
              intro="Deeper technical notes on the architecture. Expand any section to read more."
              accent={accent.text}
            />
            <div className="space-y-3">
              {project.architecture.map((arch, idx) => (
                <Reveal key={arch.title} delay={idx * 0.05}>
                  <details
                    open={idx === 0}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] open:border-white/20"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                      <span className={cn('font-mono text-xs font-bold', accent.text)}>{pad(idx + 1)}</span>
                      <span className="flex-1 text-base font-semibold sm:text-lg">{arch.title}</span>
                      <FiChevronDown className="shrink-0 text-neutral-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-6 sm:px-6">
                      <p className="max-w-3xl text-[15px] leading-relaxed text-neutral-300">{arch.description}</p>
                      <ul className="mt-4 space-y-2">
                        {arch.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-sm text-neutral-300">
                            <FiCheck className={cn('mt-0.5 shrink-0', accent.text)} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Tech stack */}
          <section className="mb-24">
            <SectionHeading eyebrow="Built with" title="Tech stack" accent={accent.text} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.techStack.map((stack, idx) => (
                <Reveal
                  key={stack.category}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {stack.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Prev / next */}
          <nav aria-label="More projects" className="grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2">
            <ProjectNavCard project={prevProject} direction="prev" />
            <ProjectNavCard project={nextProject} direction="next" />
          </nav>
        </div>
      </main>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  accent,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  accent: string;
}) {
  return (
    <Reveal className="mb-8 max-w-2xl sm:mb-10">
      <p className={cn('mb-2 font-mono text-xs uppercase tracking-[0.2em]', accent)}>{eyebrow}</p>
      <h2 className="font-syncopate text-2xl font-bold uppercase tracking-tight sm:text-3xl">{title}</h2>
      {intro && <p className="mt-3 leading-relaxed text-neutral-400">{intro}</p>}
    </Reveal>
  );
}

function OverviewCard({
  title,
  text,
  icon: Icon,
  accent,
  delay,
}: {
  title: string;
  text: string;
  icon: IconType;
  accent: ProjectDetail['accentColor'];
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <div className={cn('mb-3 flex items-center gap-2 text-sm font-semibold', accent.text)}>
        <Icon />
        {title}
      </div>
      <p className="text-[15px] leading-relaxed text-neutral-300 sm:text-base">{text}</p>
    </Reveal>
  );
}

function ProjectNavCard({ project, direction }: { project: ProjectDetail; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next';
  return (
    <TransitionLink
      href={projectPath(project.slug)}
      className={cn(
        'group flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]',
        isNext && 'sm:items-end sm:text-right'
      )}
    >
      <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-400">
        {!isNext && <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" />}
        {isNext ? 'Next project' : 'Previous project'}
        {isNext && <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />}
      </span>
      <span className="text-lg font-semibold">{project.name}</span>
      <span className="text-sm text-neutral-400">{project.category}</span>
    </TransitionLink>
  );
}
