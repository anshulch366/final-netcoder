import Link from "next/link";
import { ArrowRight, Briefcase, Compass, GraduationCap, Video } from "lucide-react";
import styles from "./who-can-join.module.css";

const AUDIENCES = [
  {
    index: "01",
    label: "Students",
    description:
      "Build in-demand tech and design skills alongside your degree with real projects and mentor guidance.",
    tag: "Foundation to job-ready",
    href: "/courses",
    variant: "orange" as const,
    Icon: GraduationCap,
  },
  {
    index: "02",
    label: "Working Professionals",
    description:
      "Upgrade your stack, stay ahead of AI and industry shifts, and accelerate into higher-impact roles.",
    tag: "Flexible live batches",
    href: "/courses",
    variant: "white" as const,
    Icon: Briefcase,
  },
  {
    index: "03",
    label: "Job Seekers",
    description:
      "Develop portfolio-worthy work, practice real interviews, and get dedicated placement support to land your role.",
    tag: "Placement assistance",
    href: "/courses",
    variant: "white" as const,
    Icon: Compass,
  },
  {
    index: "04",
    label: "Content Creators",
    description:
      "Master visual storytelling, editing, UI/UX, and performance marketing tools to grow your audience and brand.",
    tag: "Creative & growth tracks",
    href: "/digital-content-creator",
    variant: "white" as const,
    Icon: Video,
  },
];

export default function WhoCanJoinSection() {
  return (
    <section
      id="who-can-join"
      className={styles.section}
      aria-labelledby="who-can-join-heading"
      data-scroll-reveal
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Who It&apos;s For</span>
            </span>
            <h2 id="who-can-join-heading" className={styles.title}>
              <span className={styles.accent}>Who Can Join</span> Our Courses &amp; Training Programs?
            </h2>
          </div>

          <p className={styles.subtitle}>
            Our programs are open to students, graduates, working professionals, and entrepreneurs.
            Whether you&apos;re just starting your journey in technology or aiming to upgrade your
            skills, we provide a supportive learning path for every level.
          </p>
        </div>

        <ul className={styles.audienceGrid}>
          {AUDIENCES.map(({ index, label, description, tag, href, variant, Icon }) => {
            const isOrange = variant === "orange";
            return (
              <li
                key={label}
                className={isOrange ? `${styles.card} ${styles.cardOrange}` : `${styles.card} ${styles.cardWhite}`}
              >
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon className={styles.icon} strokeWidth={1.9} />
                  </span>
                  <span className={styles.index}>{index}</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{label}</h3>
                  <p className={styles.cardDescription}>{description}</p>
                </div>

                <Link href={href} className={styles.cardFoot}>
                  <span>{tag}</span>
                  <ArrowRight className={styles.footArrow} strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
