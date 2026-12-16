import Link from "next/link";
import ResourceLinkCard from "./ResourceLinkCard";
import styles from "./free-resources.module.css";

const resources = [
  { title: "DSA Tutorial", href: "/resources/dsa", icon: "code" },
  { title: "Python Tutorial", href: "/resources/python", icon: "python" },
  { title: "Java Tutorial", href: "/resources/java", icon: "java" },
  { title: "JavaScript Tutorial", href: "/resources/javascript", icon: "javascript" },
  { title: "Online Compilers", href: "/resources", icon: "compiler" },
  { title: "Quizzes", href: "/resources/dsa/quiz", icon: "quiz" },
] as const;

export default function FreeResourcesSection() {
  return (
    <section className={styles.section} aria-labelledby="free-resources-title" data-scroll-reveal>
      <div className={styles.inner}>
        <header className={styles.sectionHeader}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>LEARN AT YOUR OWN PACE</p>
            <h2 id="free-resources-title">Upskill with our <span>Free Resources</span></h2>
            <p className={styles.description}>
              Explore practical tutorials, quizzes, and learning tools made to help you build skills and move forward.
            </p>
          </div>
          <Link href="/resources" className={styles.exploreButton}>
            Explore resources <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className={styles.resourceArea}>
          <div className={styles.connector} aria-hidden="true">
            <svg viewBox="0 0 720 500" preserveAspectRatio="none">
              <path d="M360 34v314M360 78H165M360 78h195M360 218H165M360 218h195M360 358H165M360 358h195M165 78v280q0 55 54 55h141m-195-55q0 55 54 55h141M555 78v280q0 55-54 55H360m195-55q0 55-54 55H360" />
            </svg>
            <i className={styles.nodeOne} /><i className={styles.nodeTwo} /><i className={styles.nodeThree} /><i className={styles.nodeFour} />
          </div>
          <div className={styles.cardGrid}>
            {resources.map((resource) => <ResourceLinkCard key={resource.title} {...resource} />)}
          </div>
          <div className={styles.masterclass}>
            <ResourceLinkCard title="Masterclasses" href="/courses" icon="masterclass" featured />
          </div>
        </div>
      </div>
    </section>
  );
}
