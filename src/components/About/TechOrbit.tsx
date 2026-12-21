import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
} from 'react-icons/si';
import styles from './TechOrbit.module.css';

interface OrbitTech {
  name: string;
  icon: IconType;
  color: string;
}

interface OrbitRing {
  /** Diameter as a share of the orbit box. */
  size: string;
  /** Seconds per revolution. */
  duration: number;
  reverse?: boolean;
  items: OrbitTech[];
}

const RINGS: OrbitRing[] = [
  {
    size: '50%',
    duration: 26,
    items: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    ],
  },
  {
    size: '74%',
    duration: 38,
    reverse: true,
    items: [
      { name: 'Python', icon: SiPython, color: '#FFD43B' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6B9BE8' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    size: '96%',
    duration: 52,
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Prisma', icon: SiPrisma, color: '#ffffff' },
      { name: 'scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
    ],
  },
];

const ALL_NAMES = RINGS.flatMap((ring) => ring.items.map((item) => item.name)).join(', ');

/**
 * Decorative "tech orbit": icons circling a monogram on three counter-rotating rings.
 * Pure CSS transform animations — no canvas/WebGL, so it costs next to nothing to mount.
 */
export default function TechOrbit() {
  return (
    <div className={styles.orbit} data-pause-offscreen role="img" aria-label={`Technologies I work with: ${ALL_NAMES}`}>
      <div className={styles.glow} />

      {RINGS.map((ring, ringIdx) => (
        <div
          key={ringIdx}
          className={styles.ring}
          style={
            {
              '--size': ring.size,
              '--dur': `${ring.duration}s`,
              '--dir': ring.reverse ? 'reverse' : 'normal',
              '--counter-dir': ring.reverse ? 'normal' : 'reverse',
            } as CSSProperties
          }
        >
          {ring.items.map((item, idx) => {
            // Spread items evenly, offset each ring so icons don't line up radially.
            const angle = (360 / ring.items.length) * idx + ringIdx * 40;
            const Icon = item.icon;
            return (
              <div key={item.name} className={styles.arm} style={{ '--angle': `${angle}deg` } as CSSProperties}>
                <div className={styles.slot}>
                  <span className={styles.chip}>
                    <Icon style={{ color: item.color }} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div className={styles.core}>
        <span className={styles.pulse} />
        <span className={styles.monogram}>
          B<span className={styles.accent}>.</span>
        </span>
      </div>
    </div>
  );
}
