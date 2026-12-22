import Link from "next/link";
import {
  ArrowRight,
  Braces,
  CheckSquare,
  Code2,
  Cpu,
  PlayCircle,
  Sparkles,
  Terminal,
} from "lucide-react";
import styles from "./free-resources.module.css";

const RESOURCES = [
  {
    title: "DSA Tutorial",
    tag: "Core CS",
    desc: "Arrays, trees, graphs, and problem-solving patterns for interviews.",
    href: "/resources/dsa",
    cta: "Start tutorial",
    Icon: Code2,
  },
  {
    title: "Python Tutorial",
    tag: "Backend & AI",
    desc: "Clean fundamentals, automation scripts, and data-ready Python.",
    href: "/resources/python",
    cta: "Learn Python",
    Icon: Terminal,
  },
  {
    title: "Java Tutorial",
    tag: "Programming",
    desc: "Object-oriented programming, collections, and core backend logic.",
    href: "/resources/java",
    cta: "Learn Java",
    Icon: Cpu,
  },
  {
    title: "JavaScript Tutorial",
    tag: "Frontend",
    desc: "Modern ES6+, DOM workflows, async logic, and React foundations.",
    href: "/resources/javascript",
    cta: "Learn JS",
    Icon: Braces,
  },
  {
    title: "Online Compilers",
    tag: "Practice Lab",
    desc: "Write, test, and debug snippets right in your browser with zero setup.",
    href: "/resources",
    cta: "Open compiler",
    Icon: PlayCircle,
  },
  {
    title: "Quizzes",
    tag: "Self Check",
    desc: "Test your concepts with quick topic quizzes and instant feedback.",
    href: "/resources/dsa/quiz",
    cta: "Take a quiz",
    Icon: CheckSquare,
  },
];

export default function FreeResourcesSection() {
  return (
    <section className={styles.section} aria-labelledby="free-resources-title" data-scroll-reveal>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Learn at your own pace</span>
            </p>
            <h2 id="free-resources-title" className={styles.title}>
              Upskill with our <span className={styles.accent}>Free Resources</span>
            </h2>
            <p className={styles.description}>
              Explore practical tutorials, quizzes, and browser coding tools designed to help you
              build real skills before joining a mentored cohort.
            </p>
          </div>
          <Link href="/resources" className={styles.exploreBtn}>
            Explore resources <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <div className={styles.bentoGrid}>
          {RESOURCES.map(({ title, tag, desc, href, cta, Icon }) => (
            <Link key={title} href={href} className={styles.card}>
              <div>
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon className={styles.icon} strokeWidth={1.9} />
                  </span>
                  <span className={styles.tag}>{tag}</span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </div>
              <span className={styles.cardFoot}>
                <span>{cta}</span>
                <ArrowRight className={styles.footArrow} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </Link>
          ))}

          <div className={styles.featuredCard}>
            <div className={styles.featuredLeft}>
              <span className={styles.featuredBadge}>
                <Sparkles size={13} aria-hidden="true" />
                <span>Mentor-Led Programs</span>
              </span>
              <h3 className={styles.featuredTitle}>Ready for live Masterclasses?</h3>
              <p className={styles.featuredDesc}>
                Move from self-paced tutorials to structured cohorts with live projects, 1:1 mentor
                code reviews, verified certificates, and placement support.
              </p>
            </div>
            <Link href="/courses" className={styles.featuredBtn}>
              Browse Masterclasses <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
