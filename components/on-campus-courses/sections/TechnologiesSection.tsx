import Link from "next/link";
import { technologyGroups } from "@/data/on-campus-courses";
import styles from "../on-campus-courses.module.css";

export default function TechnologiesSection() {
  return (
    <section className={styles.technologySection} aria-labelledby="technology-title">
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>Tools &amp; subject areas</p>
          <h2 id="technology-title">Technologies across our courses</h2>
        </div>
        <p>Tools depend on the program. These are drawn from the course outlines and descriptions.</p>
      </div>
      <div className={styles.technologyGrid}>
        {technologyGroups.map((group, index) => (
          <article className={styles.technologyCard} key={group.title}>
            <div className={styles.technologyCardHeading}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
            </div>
            <div className={styles.technologyItems}>
              {group.items.map((item) => <span key={item}>{item}</span>)}
            </div>
            <Link href={group.href}>Explore {group.course} <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
