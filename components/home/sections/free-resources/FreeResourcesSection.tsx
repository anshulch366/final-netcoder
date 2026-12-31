import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import styles from "./free-resources.module.css";

const RESOURCES = [
  {
    title: "DSA Tutorial",
    tag: "Core CS",
    desc: "Arrays, trees, graphs, and problem-solving patterns for interviews.",
    href: "/resources/dsa",
    logo: "/images/subjects/dsa.webp",
    side: "left" as const,
  },
  {
    title: "Python Tutorial",
    tag: "Backend & AI",
    desc: "Clean fundamentals, automation scripts, and data-ready Python.",
    href: "/resources/python",
    logo: "/images/subjects/python.webp",
    side: "right" as const,
  },
  {
    title: "Java Tutorial",
    tag: "Programming",
    desc: "Object-oriented programming, collections, and core backend logic.",
    href: "/resources/java",
    logo: "/images/subjects/java.webp",
    side: "left" as const,
  },
  {
    title: "JavaScript Tutorial",
    tag: "Frontend",
    desc: "Modern ES6+, DOM workflows, async logic, and interactive UI.",
    href: "/resources/javascript",
    logo: "/images/subjects/javascript.webp",
    side: "right" as const,
  },
  {
    title: "React Tutorial",
    tag: "Web Apps",
    desc: "Components, hooks, state management, and real frontend architecture.",
    href: "/resources/react",
    logo: "/images/subjects/react.webp",
    side: "left" as const,
  },
  {
    title: "SQL & Databases",
    tag: "Data",
    desc: "Queries, JOINs, schema design, and analytics-ready database skills.",
    href: "/resources/sql",
    logo: "/images/subjects/sql.webp",
    side: "right" as const,
  },
  {
    title: "HTML5 & CSS3",
    tag: "Web Design",
    desc: "Semantic layouts, responsive Flexbox, Grid, and accessible UI styling.",
    href: "/resources/html",
    logo: "/images/subjects/html.webp",
    side: "left" as const,
  },
  {
    title: "TypeScript",
    tag: "Typed JS",
    desc: "Static typing, interfaces, generics, and safer scalable web code.",
    href: "/resources/typescript",
    logo: "/images/subjects/typescript.webp",
    side: "right" as const,
  },
  {
    title: "Node.js",
    tag: "Server & APIs",
    desc: "REST APIs, async runtimes, middleware, and production JavaScript backends.",
    href: "/resources/nodejs",
    logo: "/images/subjects/nodejs.webp",
    side: "left" as const,
  },
  {
    title: "PHP & Laravel",
    tag: "Full Stack",
    desc: "Dynamic web backends, routing, authentication, and database apps.",
    href: "/resources/php",
    logo: "/images/subjects/php.webp",
    side: "right" as const,
  },
];

export default function FreeResourcesSection() {
  return (
    <section className={styles.section} aria-labelledby="free-resources-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <p className={styles.eyebrow}>
              <span>Learn at your own pace</span>
            </p>
            <h2 id="free-resources-title" className={styles.title}>
              Upskill with our <span className={styles.accent}>Free Resources</span>
            </h2>
            <p className={styles.description}>
              Explore practical tutorials across core programming languages and structured guides
              before moving into a mentor-led cohort.
            </p>
          </div>
          <Link href="/resources" className={styles.exploreBtn}>
            Explore resources <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <div className={styles.hubRow}>
          <div className={styles.hubPill}>
            <span>Netcoder Free Learning Hub</span>
          </div>
        </div>

        <div className={styles.treeStage}>
          <span className={styles.stemLine} aria-hidden="true" />

          <div className={styles.treeGrid}>
            {RESOURCES.map(({ title, tag, desc, href, logo, side }) => (
              <Link
                key={title}
                href={href}
                className={`${styles.card} ${side === "left" ? styles.cardLeft : styles.cardRight}`}
              >
                <span className={styles.logoBox}>
                  <img src={logo} alt={`${title} logo`} className={styles.logoImg} loading="lazy" />
                </span>
                <div className={styles.cardContent}>
                  <span className={styles.tag}>{tag}</span>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
                <ArrowRight className={styles.arrowIcon} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
}
