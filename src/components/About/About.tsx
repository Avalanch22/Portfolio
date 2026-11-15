import styles from './About.module.css';
import TechOrbit from './TechOrbit';

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>

        <div className={styles.aboutGrid}>
          {/* Left Text & Stats Content */}
          <div className={styles.aboutText}>
            <p>
              I am a passionate developer with a keen eye for design. I specialize in building robust applications that provide exceptional user experiences.
            </p>
            <p>
              My approach combines clean code architecture with modern design trends like glassmorphism, dynamic typography, and fluid micro-animations.
            </p>
            <p>
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source, or refining my craft.
            </p>

            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statNum}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNum}>20+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
            </div>
          </div>

          {/* Right: tech-stack orbit (pure CSS, no WebGL) */}
          <div className="flex w-full items-center justify-center py-4 lg:py-0">
            <TechOrbit />
          </div>
        </div>
      </div>
    </section>
  );
}
